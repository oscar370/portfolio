<script lang="ts">
	import { schoolProjects } from '../data/school-projects';
	import ProjectCard from './ProjectCard.svelte';

	let projectsSorted = schoolProjects
		.slice()
		.sort((a, b) => b.release.getTime() - a.release.getTime());
</script>

<section class="space-y-2">
	<h2 class="text-lg font-bold">Proyectos escolares</h2>

	<div class="flex w-full justify-center">
		<ul class="grid grid-cols-1 gap-2 md:grid-cols-3">
			{#each projectsSorted as project (project.name)}
				<li>
					<ProjectCard {project} />
				</li>
			{/each}
		</ul>
	</div>
</section>
