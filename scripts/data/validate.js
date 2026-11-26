/**
 * Automated Data Validation & Parity Verification Script for Balmon Pekanbaru
 * Checks Gates T2 (JSON Syntax), T4 (Identity Integrity), T5 (Reference Integrity),
 * T6 (Static Data Parity), and T10 (Link Integrity).
 */

import fs from 'node:fs';
import path from 'node:path';
import { staticContracts, validateStaticData } from '../../src/lib/contracts/static-validation.js';
import { validateStaticReferences } from '../../src/lib/contracts/content-integrity.js';
import { getContentWarnings } from '../../src/lib/contracts/content-policy.js';

const DATA_DIR = path.resolve('src/lib/data');

const results = {
	gates: {},
	errors: [],
	warnings: []
};

function pass(gate, message) {
	console.log(`[PASS] ${gate}: ${message}`);
	results.gates[gate] = 'PASS';
}

function fail(gate, message) {
	console.error(`[FAIL] ${gate}: ${message}`);
	results.gates[gate] = 'FAIL';
	results.errors.push(`${gate}: ${message}`);
}

function readJson(relativePath) {
	const fullPath = path.join(DATA_DIR, relativePath);
	if (!fs.existsSync(fullPath)) {
		throw new Error(`File not found: ${fullPath}`);
	}
	const content = fs.readFileSync(fullPath, 'utf-8');
	return JSON.parse(content);
}

// -------------------------------------------------------------
// GATE T2: JSON SYNTAX VERIFICATION
// -------------------------------------------------------------
console.log('\n--- Gate T2: JSON Syntax Verification ---');
const expectedJsonFiles = [
	'contacts/office.json',
	'services/catalog.json',
	'services/portals.json',
	'services/faqs.json',
	'services/complaint.json',
	'public_information/documents.json',
	'public_information/ppid.json',
	'publications/articles.json',
	'publications/education.json',
	'publications/featured-video.json',
	'institution/profile.json',
	'institution/functions.json',
	'institution/organization.json',
	'institution/legal-bases.json',
	'coverage/districts.json',
	'coverage/spectrum-applications.json',
	'coverage/summary.json',
	'performance/metrics-2025.json',
	'performance/distribution-2025.json',
	'performance/reports.json',
	'site_content/hero.json',
	'site_content/homepage.json'
];

let syntaxPassed = true;
const loadedData = {};

for (const file of expectedJsonFiles) {
	try {
		loadedData[file] = readJson(file);
	} catch (err) {
		syntaxPassed = false;
		fail('T2', `Syntax error or missing file in ${file}: ${err.message}`);
	}
}

if (syntaxPassed) {
	pass('T2', `All ${expectedJsonFiles.length} modular JSON files parsed successfully.`);
}

// Schema validation is separate from fixed Task 11 baseline parity counts.
let schemaPassed = true;
for (const file of expectedJsonFiles) {
	const issues = validateStaticData(loadedData[file], file);
	if (issues.length) {
		schemaPassed = false;
		issues.forEach((issue) => fail('T13-SCHEMA', issue));
	}
	for (const warning of getContentWarnings(loadedData[file], file)) {
		results.warnings.push(warning);
		console.warn(`[WARNING] ${warning}`);
	}
}
if (Object.keys(staticContracts).length !== expectedJsonFiles.length) {
	schemaPassed = false;
	fail('T13-SCHEMA', 'Static contract mapping coverage differs from canonical file inventory');
}
if (schemaPassed)
	pass(
		'T13-SCHEMA',
		`Validated ${expectedJsonFiles.length}/22 canonical files against exact schemas/subschemas using Ajv 2020-12`
	);
for (const issue of validateStaticReferences(loadedData)) fail('T13-REFERENCE', issue);

if (process.argv.includes('--schema-only')) {
	process.exit(results.errors.length ? 1 : 0);
}

// -------------------------------------------------------------
// GATE T4: IDENTITY INTEGRITY (UNIQUE IDS & SLUGS)
// -------------------------------------------------------------
console.log('\n--- Gate T4: Identity Integrity ---');
let identityPassed = true;

function checkUniqueness(items, idKey, collectionName) {
	const seen = new Set();
	for (const item of items) {
		const val = item[idKey];
		if (!val) {
			identityPassed = false;
			fail('T4', `Missing ${idKey} in ${collectionName}`);
		} else if (seen.has(val)) {
			identityPassed = false;
			fail('T4', `Duplicate ${idKey} "${val}" in ${collectionName}`);
		} else {
			seen.add(val);
		}
	}
}

if (loadedData['services/catalog.json']) {
	checkUniqueness(loadedData['services/catalog.json'], 'id', 'services/catalog (id)');
	checkUniqueness(loadedData['services/catalog.json'], 'slug', 'services/catalog (slug)');
}

if (loadedData['services/portals.json']) {
	checkUniqueness(loadedData['services/portals.json'], 'id', 'services/portals (id)');
}

if (loadedData['public_information/documents.json']) {
	checkUniqueness(
		loadedData['public_information/documents.json'],
		'id',
		'public_information/documents (id)'
	);
}

if (loadedData['publications/articles.json']) {
	checkUniqueness(loadedData['publications/articles.json'], 'id', 'publications/articles (id)');
	checkUniqueness(loadedData['publications/articles.json'], 'slug', 'publications/articles (slug)');
}

if (loadedData['publications/education.json']) {
	checkUniqueness(loadedData['publications/education.json'], 'id', 'publications/education (id)');
	checkUniqueness(
		loadedData['publications/education.json'],
		'slug',
		'publications/education (slug)'
	);
}

if (loadedData['coverage/districts.json']) {
	checkUniqueness(loadedData['coverage/districts.json'], 'name', 'coverage/districts (name)');
}

if (loadedData['coverage/spectrum-applications.json']) {
	checkUniqueness(
		loadedData['coverage/spectrum-applications.json'],
		'id',
		'coverage/spectrum-applications (id)'
	);
}

if (identityPassed) {
	pass('T4', 'All entity IDs and slugs are globally unique within their domains.');
}

// -------------------------------------------------------------
// GATE T5: REFERENCE INTEGRITY
// -------------------------------------------------------------
console.log('\n--- Gate T5: Reference Integrity ---');
let referencePassed = true;

// Verify video reference in education
const featuredVideoId = loadedData['publications/featured-video.json']?.id;
if (loadedData['publications/education.json']) {
	for (const topic of loadedData['publications/education.json']) {
		if (topic.videoId && topic.videoId !== featuredVideoId) {
			referencePassed = false;
			fail('T5', `Education topic "${topic.id}" references unknown videoId "${topic.videoId}"`);
		}
	}
}

// Verify document reference in performance
const docIds = new Set(loadedData['public_information/documents.json']?.map((d) => d.id) || []);
const perfDocId = loadedData['performance/metrics-2025.json']?.documentId;
if (perfDocId && !docIds.has(perfDocId)) {
	referencePassed = false;
	fail('T5', `Performance metrics references unknown documentId "${perfDocId}"`);
}

if (referencePassed) {
	pass('T5', 'All cross-domain references resolve successfully.');
}

// -------------------------------------------------------------
// GATE T6: STATIC DATA PARITY
// -------------------------------------------------------------
console.log('\n--- Gate T6: Static Data Parity ---');
let parityPassed = true;

// Check office name
const office = loadedData['contacts/office.json'];
if (office?.officeName !== 'Balai Monitor Spektrum Frekuensi Radio Kelas I Pekanbaru') {
	parityPassed = false;
	fail('T6', `Office name mismatch: got "${office?.officeName}"`);
}

// Check 12 districts in coverage
const districts = loadedData['coverage/districts.json'];
if (districts?.length !== 12) {
	parityPassed = false;
	fail('T6', `Expected 12 districts, got ${districts?.length}`);
}

// Check 8 news articles
const articles = loadedData['publications/articles.json'];
if (articles?.length !== 8) {
	parityPassed = false;
	fail('T6', `Expected 8 articles, got ${articles?.length}`);
}

// Check 7 education topics
const edu = loadedData['publications/education.json'];
if (edu?.length !== 7) {
	parityPassed = false;
	fail('T6', `Expected 7 education topics, got ${edu?.length}`);
}

// Check 4 services
const catalog = loadedData['services/catalog.json'];
if (catalog?.length !== 4) {
	parityPassed = false;
	fail('T6', `Expected 4 services, got ${catalog?.length}`);
}

// Check 8 portals
const portals = loadedData['services/portals.json'];
if (portals?.length !== 8) {
	parityPassed = false;
	fail('T6', `Expected 8 portals, got ${portals?.length}`);
}

// Check 10 public documents
const docs = loadedData['public_information/documents.json'];
if (docs?.length !== 10) {
	parityPassed = false;
	fail('T6', `Expected 10 documents, got ${docs?.length}`);
}

// Check 9 operational functions
const funcs = loadedData['institution/functions.json'];
if (funcs?.length !== 9) {
	parityPassed = false;
	fail('T6', `Expected 9 functions, got ${funcs?.length}`);
}

// Check 5 leaders
const org = loadedData['institution/organization.json'];
if (org?.leaders?.length !== 5) {
	parityPassed = false;
	fail('T6', `Expected 5 leaders, got ${org?.leaders?.length}`);
}

if (parityPassed) {
	pass('T6', 'Static data parity 100% matched against baseline.');
}

// -------------------------------------------------------------
// GATE T10: LINK INTEGRITY
// -------------------------------------------------------------
console.log('\n--- Gate T10: Link Integrity ---');
let linksPassed = true;

const expectedUrls = {
	isr: 'https://isr.postel.go.id/',
	billing: 'https://billing-isr.komdigi.go.id/',
	gangguan: 'https://laporgangguansfr.postel.go.id/',
	iarIkrap: 'https://iar-ikrap.postel.go.id/',
	serena: 'https://serena.postel.go.id/'
};

for (const [key, expected] of Object.entries(expectedUrls)) {
	const portal = portals?.find((p) => p.id === (key === 'iarIkrap' ? 'iar-ikrap' : key));
	if (!portal || portal.url !== expected) {
		linksPassed = false;
		fail('T10', `Portal "${key}" URL mismatch. Expected: ${expected}, got: ${portal?.url}`);
	}
}

if (linksPassed) {
	pass('T10', 'All critical official portal URLs match exact baseline targets.');
}

console.log('\n=== Summary of Validation Gates ===');
console.table(results.gates);

if (results.errors.length > 0) {
	console.error('Validation failed with errors:');
	for (const e of results.errors) console.error(`- ${e}`);
	process.exit(1);
} else {
	console.log('All executed data validation gates passed successfully!\n');
	process.exit(0);
}
