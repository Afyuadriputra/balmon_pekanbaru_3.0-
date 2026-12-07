import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { Ajv2020 } from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import standaloneCode from 'ajv/dist/standalone/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '../..');
const contractsDir = path.join(rootDir, 'src/lib/contracts');
const schemasDir = path.join(contractsDir, 'schemas');
const outDir = path.join(contractsDir, 'generated');
const outFile = path.join(outDir, 'standalone-validators.js');

function readJson(filePath) {
	return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

const contacts = readJson(path.join(schemasDir, 'contacts.schema.json'));
const institution = readJson(path.join(schemasDir, 'institution.schema.json'));
const services = readJson(path.join(schemasDir, 'services.schema.json'));
const publicInfo = readJson(path.join(schemasDir, 'public-information.schema.json'));
const publications = readJson(path.join(schemasDir, 'publications.schema.json'));
const coverage = readJson(path.join(schemasDir, 'coverage.schema.json'));
const performance = readJson(path.join(schemasDir, 'performance.schema.json'));
const siteContent = readJson(path.join(schemasDir, 'site-content.schema.json'));
const staticContracts = readJson(path.join(contractsDir, 'static-contracts.json'));

const domainSchemas = {
	contacts,
	institution,
	services,
	'public-information': publicInfo,
	publications,
	coverage,
	performance,
	'site-content': siteContent
};

const apiEnvelopeSchema = {
	type: 'object',
	required: ['success', 'data'],
	properties: {
		success: { type: 'boolean' },
		data: {},
		meta: {
			type: 'object',
			required: ['timestamp', 'version', 'sourceMode'],
			properties: {
				timestamp: { type: 'string', format: 'date-time' },
				version: { type: 'string' },
				sourceMode: { type: 'string' }
			}
		},
		error: {
			type: 'object',
			required: ['code', 'message'],
			properties: { code: { type: 'string' }, message: { type: 'string' } }
		}
	}
};

const candidateSchemas = [
	// Root schemas
	...Object.values(domainSchemas),
	// Static contracts
	...Object.values(staticContracts).map(([domain, prop]) => {
		const root = domainSchemas[domain];
		return prop ? root.properties[prop] : root;
	}),
	// API envelope
	apiEnvelopeSchema,
	// Coverage API
	coverage.properties.districts,
	coverage.properties.spectrumApplications,
	coverage.$defs.legacySpectrumApplications,
	coverage.properties.summary,
	coverage.$defs.legacySummary,
	// Institution API
	institution.properties.profile,
	{ anyOf: [institution.properties.profile, institution.$defs.legacyProfile] },
	institution.properties.functions,
	institution.properties.organization.properties.leaders,
	institution.properties.legalBases,
	// Performance API
	performance.$defs.response,
	performance.properties.distribution,
	// Public Info API
	publicInfo.properties.documents,
	publicInfo.properties.documents.items,
	publicInfo.properties.ppid,
	// Publications API
	{ type: 'array', items: publications.$defs.articlesResponseItem },
	publications.properties.articles,
	publications.$defs.articlesResponseItem,
	publications.properties.articles.items,
	{ type: 'array', items: publications.$defs.educationResponseItem },
	publications.properties.education,
	publications.$defs.educationResponseItem,
	publications.properties.education.items,
	publications.properties.featuredVideo,
	// Services API
	services.properties.catalog,
	services.properties.catalog.items,
	services.properties.portals,
	services.properties.faqs,
	services.properties.complaint,
	// Site Content API
	siteContent.properties.hero,
	siteContent.$defs.legacyHomepage,
	siteContent.$defs.homepageResponse,
	siteContent.properties.homepage
];

const uniqueByFingerprint = new Map();
for (const schema of candidateSchemas) {
	if (!schema) throw new Error('Encountered undefined schema in standalone generator');
	const fp = JSON.stringify(schema);
	if (!uniqueByFingerprint.has(fp)) {
		uniqueByFingerprint.set(fp, schema);
	}
}

const ajv = new Ajv2020({
	allErrors: true,
	strict: true,
	strictRequired: false,
	coerceTypes: false,
	useDefaults: false,
	removeAdditional: false,
	code: { source: true, esm: true }
});
ajv.addKeyword('example');
addFormats(ajv);

function hashString(str) {
	let h1 = 0x811c9dc5;
	let h2 = 0x811c9dc5;
	for (let i = 0; i < str.length; i++) {
		const c = str.charCodeAt(i);
		h1 ^= c;
		h1 = Math.imul(h1, 0x01000193);
		h2 ^= c + (i & 0xff);
		h2 = Math.imul(h2, 0x01000193);
	}
	return `${(h1 >>> 0).toString(16).padStart(8, '0')}${(h2 >>> 0).toString(16).padStart(8, '0')}`;
}

const exportMap = {};
const hashEntries = [];
const seenHashes = new Set();
let idx = 0;

for (const [fp, schema] of uniqueByFingerprint.entries()) {
	const fnName = `v_${idx++}`;
	const keyId = `urn:balmon:validator:${fnName}`;
	const cloned = { ...schema, $id: keyId };
	ajv.addSchema(cloned, keyId);
	exportMap[fnName] = keyId;
	const h = hashString(fp);
	if (seenHashes.has(h)) {
		throw new Error(`Hash collision detected for schema ${fnName}: ${h}`);
	}
	seenHashes.add(h);
	hashEntries.push([h, fnName]);
}

let code = standaloneCode(ajv, exportMap);

const lookupEntries = hashEntries.map(([h, fnName]) => `\t['${h}', ${fnName}]`).join(',\n');

const header = `// @ts-nocheck\n/* eslint-disable */\n// AUTO-GENERATED by scripts/contracts/generate-validators.js — DO NOT EDIT MANUALLY.\n`;
const footer = `\nexport const validatorsByHash = new Map([\n${lookupEntries}\n]);\n`;
const finalOutput = header + code + footer;

const checkOnly = process.argv.includes('--check');
if (checkOnly) {
	if (!fs.existsSync(outFile)) {
		console.error('Generated validator file missing:', outFile);
		process.exit(1);
	}
	const existingHash = createHash('sha256').update(fs.readFileSync(outFile, 'utf8')).digest('hex');
	const expectedHash = createHash('sha256').update(finalOutput).digest('hex');
	if (existingHash !== expectedHash) {
		console.error(
			'Generated validators are stale! Run: node scripts/contracts/generate-validators.js'
		);
		process.exit(1);
	}
	console.log(
		`[PASS] Standalone validators up-to-date (${hashEntries.length} schemas, sha256=${expectedHash.slice(0, 12)})`
	);
} else {
	fs.mkdirSync(outDir, { recursive: true });
	fs.writeFileSync(outFile, finalOutput, 'utf8');
	console.log(
		`Generated ${hashEntries.length} standalone validators -> ${path.relative(rootDir, outFile)} (${finalOutput.length} bytes)`
	);
}
