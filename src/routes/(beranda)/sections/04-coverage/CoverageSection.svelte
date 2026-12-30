<script lang="ts">
	// 01. PROPS & TYPE CONTRACT
	import type { CoverageData } from '../../data/04-coverage';
	import WorkRegion from './WorkRegion.svelte';
	let { data }: { data: CoverageData } = $props();
</script>

<!-- 02. SECTION SHELL (id="work-region" menjaga nav/test & content-visibility di src/app.css) -->
<section id="work-region" aria-labelledby="work-region-title" class="scroll-mt-24 overflow-x-clip border-t border-border-subtle bg-background text-primary-navy">
	<WorkRegion {data} />
</section>