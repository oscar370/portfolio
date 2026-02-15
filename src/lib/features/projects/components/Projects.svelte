<script>
	import { Button } from '$lib/components/ui/button';
	import { ChevronDown } from '@lucide/svelte';
	import { quintOut } from 'svelte/easing';
	import { slide } from 'svelte/transition';
	import { projects } from '../data/projects';
	import ProjectCard from './ProjectCard.svelte';

	let limit = $state(3);
	let projectsSorted = $derived(
		projects
			.slice()
			.sort((a, b) => b.release.getTime() - a.release.getTime())
			.slice(0, limit)
	);

	function handleLoadMore() {
		limit += 3;
	}

	function handleResetLimit() {
		limit = 3;
	}
</script>

<section class="space-y-2">
	<div class="flex items-center justify-between">
		<h2 class="mb-0 text-lg font-bold">Proyectos</h2>
		{#if limit > 3}
			<Button onclick={handleResetLimit} variant="ghost">
				<span>Contraer sección</span>
				<ChevronDown />
			</Button>
		{/if}
	</div>

	<div class="flex w-full justify-center">
		<ul class="grid grid-cols-1 gap-2 md:grid-cols-3">
			{#each projectsSorted as project (project.name)}
				<li transition:slide={{ duration: 300, easing: quintOut, axis: 'y' }}>
					<ProjectCard {project} />
				</li>
			{/each}
		</ul>
	</div>

	{#if projectsSorted.length >= limit}
		<div class="flex w-full justify-center">
			<Button onclick={handleLoadMore}>Cargar más</Button>
		</div>
	{/if}
</section>
