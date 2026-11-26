/**
 * Identity uniqueness belongs to complete collections, not item schemas.
 * @param {unknown} data
 * @param {string} [path]
 * @returns {string[]}
 */
export function validateCollectionIdentity(data, path = 'root') {
	const issues = [];
	if (Array.isArray(data)) {
		for (const key of ['id', 'slug']) {
			const seen = new Set();
			for (const [index, item] of data.entries()) {
				if (item && typeof item === 'object' && Object.hasOwn(item, key)) {
					const value = item[key];
					if (seen.has(value)) issues.push(`${path}[${index}].${key}: duplicate ${key} '${value}'`);
					seen.add(value);
				}
			}
		}
		data.forEach((value, index) =>
			issues.push(...validateCollectionIdentity(value, `${path}[${index}]`))
		);
	} else if (data && typeof data === 'object') {
		for (const [key, value] of Object.entries(data))
			issues.push(...validateCollectionIdentity(value, `${path}.${key}`));
	}
	return issues;
}

/**
 * Cross-file references must be checked against the same provider snapshot.
 * @param {Record<string, unknown>} files
 * @returns {string[]}
 */
export function validateStaticReferences(files) {
	const issues = [];
	const documents = files['public_information/documents.json'];
	const documentIds = new Set(Array.isArray(documents) ? documents.map((d) => d.id) : []);
	const video = files['publications/featured-video.json'];
	const videoId = video && typeof video === 'object' && 'id' in video ? video.id : undefined;
	const education = files['publications/education.json'];
	if (Array.isArray(education))
		for (const topic of education) {
			if (topic.videoId && topic.videoId !== videoId)
				issues.push(`education.${topic.id}.videoId: unknown reference '${topic.videoId}'`);
		}
	const metrics = files['performance/metrics-2025.json'];
	const reports = files['performance/reports.json'];
	const referenced = [metrics, ...(Array.isArray(reports) ? reports : [])];
	for (const item of referenced) {
		if (
			item &&
			typeof item === 'object' &&
			'documentId' in item &&
			!documentIds.has(item.documentId)
		) {
			issues.push(`performance.documentId: unknown reference '${item.documentId}'`);
		}
	}
	return issues;
}
