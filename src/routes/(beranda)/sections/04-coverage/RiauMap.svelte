<script lang="ts">
	import { onMount } from 'svelte';
	import { MapPinned, Map, AlertCircle, RadioTower } from '@lucide/svelte';
	import type { FeatureCollection, MultiPolygon } from 'geojson';
	import type { CoverageData } from '../../data/04-coverage';

	type District = CoverageData['workRegion']['districts'][number];
	type Shape = { key: string; name: string; path: string };
	type Status = 'loading' | 'ready' | 'error';

	let { districts }: { districts: readonly District[] } = $props();

	let root = $state<HTMLDivElement>();
	let shapes = $state<Shape[]>([]);
	let selectedKey = $state('');
	let status = $state<Status>('loading');

	const format = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 2 });
	const normalize = (name: string) =>
		name
			.toLowerCase()
			.replace(/\b(kabupaten|kab\.?|kota)\b/g, '')
			.replace(/[^a-z0-9]/g, '');

	const getName = (props: Record<string, unknown> | null): string => {
		const name = props?.province;
		if (typeof name === 'string' && name.trim()) return name.trim();
		throw new Error('Properti province tidak ditemukan pada GeoJSON.');
	};

	const selectedDistrict = $derived(districts.find((d) => normalize(d.name) === selectedKey));
	const selectedMapped = $derived(shapes.some((s) => s.key === selectedKey));
	const missingDistricts = $derived(
		districts.filter((d) => !shapes.some((s) => s.key === normalize(d.name)))
	);
	const percentage = (d: District) =>
		d.totalIsr > 0 ? Math.round((d.monitoredIsr / d.totalIsr) * 100) : 0;

	async function loadMap(signal: AbortSignal) {
		try {
			const [d3, response] = await Promise.all([
				import('d3-geo'),
				fetch('/geojson/riau.geojson', { signal })
			]);
			if (!response.ok) throw new Error(`GeoJSON HTTP ${response.status}`);

			const geojson = (await response.json()) as FeatureCollection<MultiPolygon>;
			if (geojson.type !== 'FeatureCollection' || !geojson.features?.length)
				throw new Error('GeoJSON harus berupa FeatureCollection.');

			if (geojson.features.some((f) => f.geometry?.type !== 'MultiPolygon'))
				throw new Error('Geometri harus berupa MultiPolygon.');

			const projection = d3.geoMercator().fitExtent(
				[
					[24, 24],
					[936, 516]
				],
				geojson
			);
			const path = d3.geoPath(projection);
			const mapped = geojson.features.map((feature) => ({
				name: getName(feature.properties),
				key: normalize(getName(feature.properties)),
				path: path(feature) ?? ''
			}));

			if (mapped.some((shape) => !shape.path))
				throw new Error('Ada geometri yang tidak dapat diproyeksikan.');
			if (signal.aborted) return;

			shapes = mapped;
			status = 'ready';
		} catch (error) {
			if (signal.aborted) return;
			console.error('Gagal memuat GeoJSON Riau:', error);
			status = 'error';
		}
	}

	onMount(() => {
		const controller = new AbortController();

		if (!root || typeof IntersectionObserver === 'undefined') {
			void loadMap(controller.signal);
			return () => controller.abort();
		}

		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry?.isIntersecting) return;
				observer.disconnect();
				void loadMap(controller.signal);
			},
			{ rootMargin: '250px' }
		);

		observer.observe(root);
		return () => {
			observer.disconnect();
			controller.abort();
		};
	});
</script>

<div bind:this={root} class="min-w-0 bg-white">
	{#if status === 'loading'}
		<div
			role="status"
			class="grid aspect-[16/9] min-h-[240px] place-items-center bg-[#F0F7FC] p-5 text-center"
		>
			<div class="flex flex-col items-center gap-3 text-[#526977]">
				<Map size={30} strokeWidth={1.5} class="text-[#006FB4]" aria-hidden="true" />
				<p class="text-xs font-medium">Memuat peta administratif Provinsi Riau...</p>
			</div>
		</div>
	{:else if status === 'error'}
		<div
			role="status"
			class="flex min-h-[220px] flex-col items-center justify-center gap-3 bg-[#F8FBFD] p-6 text-center"
		>
			<AlertCircle size={28} strokeWidth={1.5} class="text-[#A87313]" aria-hidden="true" />
			<p class="text-sm font-semibold text-[#102F46]">Peta interaktif belum tersedia</p>
			<p class="max-w-[36ch] text-xs leading-relaxed text-[#607482]">
				Silakan pilih tampilan infografis untuk melihat wilayah kerja Balmon Pekanbaru.
			</p>
		</div>
	{:else}
		<!-- Map toolbar: usable on mobile and desktop -->
		<div
			class="flex flex-col gap-3 border-b border-[#E6EDF3] p-3 sm:flex-row sm:items-center sm:justify-between sm:px-4"
		>
			<div class="flex items-center gap-2">
				<MapPinned size={17} class="shrink-0 text-[#006FB4]" aria-hidden="true" />
				<div>
					<p class="text-xs font-semibold text-[#102F46]">Peta Wilayah Administratif</p>
					<p class="text-[0.625rem] text-[#607482]">
						{shapes.length} wilayah memiliki batas geometri
					</p>
				</div>
			</div>

			<div class="flex items-center gap-2">
				<label for="riau-map-select" class="shrink-0 text-[0.6875rem] font-medium text-[#526977]"
					>Wilayah</label
				>
				<select
					id="riau-map-select"
					value={selectedKey}
					onchange={(event) => (selectedKey = event.currentTarget.value)}
					class="min-h-11 min-w-0 flex-1 rounded-lg border border-[#DCE7EE] bg-white px-3 py-2 text-xs font-medium text-[#102F46] focus:border-[#006FB4] focus:ring-2 focus:ring-[#006FB4]/20 sm:max-w-[230px]"
				>
					<option value="">Pilih kabupaten/kota</option>
					{#each districts as district (district.name)}
						<option value={normalize(district.name)}>{district.name}</option>
					{/each}
				</select>
			</div>
		</div>

		<!-- Interactive vector map -->
		<div class="overflow-x-auto bg-[#EDF5FB]">
			<svg
				viewBox="0 0 960 540"
				role="group"
				aria-labelledby="riau-map-title"
				class="block h-auto w-full min-w-[620px] sm:min-w-0"
			>
				<title id="riau-map-title">Peta interaktif kabupaten dan kota Provinsi Riau</title>

				{#each shapes as shape (shape.key)}
					<g
						role="button"
						tabindex="0"
						aria-label={`Pilih wilayah ${shape.name}`}
						aria-pressed={selectedKey === shape.key}
						class="group cursor-pointer outline-none"
						onclick={() => (selectedKey = shape.key)}
						onkeydown={(event) => {
							if (event.key === 'Enter' || event.key === ' ') {
								event.preventDefault();
								selectedKey = shape.key;
							}
						}}
					>
						<title>{shape.name}</title>
						<path
							d={shape.path}
							fill={selectedKey === shape.key ? '#006FB4' : '#B8D9F4'}
							stroke="#FFFFFF"
							stroke-width={selectedKey === shape.key ? 3 : 1.5}
							vector-effect="non-scaling-stroke"
							class="transition-colors duration-150 group-hover:fill-[#6BACDB] group-focus-visible:stroke-[#C7942F] motion-reduce:transition-none"
						/>
					</g>
				{/each}
			</svg>
		</div>

		<div
			class="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6EDF3] bg-[#F8FBFD] px-4 py-2.5 text-[0.625rem] text-[#526977]"
		>
			<p>Pilih wilayah pada peta atau melalui daftar.</p>
			<div class="flex items-center gap-3">
				<span class="flex items-center gap-1.5"
					><span class="size-2.5 rounded-sm bg-[#B8D9F4]"></span>Wilayah</span
				>
				<span class="flex items-center gap-1.5"
					><span class="size-2.5 rounded-sm bg-[#006FB4]"></span>Dipilih</span
				>
			</div>
		</div>

		<!-- Selected region statistics -->
		<div id="riau-map-detail" class="scroll-mt-28 p-4 sm:p-5" aria-live="polite">
			{#if selectedDistrict}
				<div class="flex flex-wrap items-start justify-between gap-2">
					<div>
						<p class="text-[0.625rem] font-semibold tracking-wide text-[#006FB4] uppercase">
							Informasi Wilayah
						</p>
						<h4 class="mt-1 text-base font-bold tracking-[-.025em] text-[#102F46]">
							{selectedDistrict.name}
						</h4>
					</div>
					<span
						class="rounded-md bg-[#E7F2FC] px-2.5 py-1 text-[0.625rem] font-semibold text-[#006FB4]"
					>
						{selectedDistrict.type}
					</span>
				</div>

				<div class="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
					<div class="rounded-lg bg-[#F0F7FC] p-3">
						<p class="text-[0.625rem] text-[#526977]">ISR Termonitor</p>
						<p class="mt-1 text-base font-bold text-[#006FB4] tabular-nums">
							{format.format(selectedDistrict.monitoredIsr)} / {format.format(
								selectedDistrict.totalIsr
							)}
						</p>
					</div>
					<div class="rounded-lg bg-[#F0F7FC] p-3">
						<p class="text-[0.625rem] text-[#526977]">Persentase ISR</p>
						<p class="mt-1 text-base font-bold text-[#006FB4] tabular-nums">
							{percentage(selectedDistrict)}%
						</p>
					</div>
					<div class="rounded-lg bg-[#F8FAFC] p-3">
						<p class="text-[0.625rem] text-[#526977]">Luas Wilayah</p>
						<p class="mt-1 text-base font-bold text-[#102F46]">
							{format.format(selectedDistrict.areaKm2)} <span class="text-xs">km²</span>
						</p>
					</div>
					<div class="rounded-lg bg-[#F8FAFC] p-3">
						<p class="text-[0.625rem] text-[#526977]">Populasi</p>
						<p class="mt-1 text-base font-bold text-[#102F46] tabular-nums">
							{format.format(selectedDistrict.population)}
						</p>
					</div>
				</div>

				{#if !selectedMapped}
					<p class="mt-3 text-[0.6875rem] leading-relaxed text-[#805C20]">
						Batas geometri {selectedDistrict.name} belum tersedia dalam GeoJSON. Statistik wilayah tetap
						dapat dilihat.
					</p>
				{/if}
			{:else}
				<div class="flex min-h-[84px] items-center gap-3 text-[#607482]">
					<RadioTower
						size={21}
						strokeWidth={1.5}
						class="shrink-0 text-[#006FB4]"
						aria-hidden="true"
					/>
					<p class="text-xs leading-relaxed">
						Pilih kabupaten atau kota untuk melihat informasi ISR, luas wilayah, dan populasi.
					</p>
				</div>
			{/if}
		</div>

		<!-- GeoJSON coverage transparency -->
		{#if missingDistricts.length}
			<div class="flex items-start gap-2 border-t border-[#F1E2BD] bg-[#FFF9EC] px-4 py-3">
				<AlertCircle size={16} class="mt-0.5 shrink-0 text-[#A87313]" aria-hidden="true" />
				<p class="text-[0.6875rem] leading-relaxed text-[#805C20]">
					Batas wilayah belum tersedia pada GeoJSON: {missingDistricts
						.map((d) => d.name)
						.join(', ')}.
				</p>
			</div>
		{/if}
	{/if}
</div>
