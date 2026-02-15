<script lang="ts">
	import GitHubIcon from '$lib/components/icons/GitHubIcon.svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Card from '$lib/components/ui/card';
	import type { Project } from '$lib/types';
	import { ArrowUpRight } from '@lucide/svelte';

	type Props = {
		project: Project;
	};

	let { project }: Props = $props();
</script>

<Card.Root class="h-full overflow-hidden pt-0">
	<img src={project.image} alt="project" />
	<Card.Header>
		<Card.Title>
			<div class="flex items-center justify-between gap-1">
				<span>{project.name}</span>

				<div class="flex gap-1">
					{#each project.badges as badge}
						{@const Icon = badge}
						<div class="size-5">
							<Icon />
						</div>
					{/each}
				</div>
			</div>
		</Card.Title>
		<Card.Description>
			{project.description}
		</Card.Description>
	</Card.Header>

	<Card.Footer class="h-full items-end space-x-2">
		<Button href={project.repo} target="_blank" rel="noopener noreferrer">
			<span>Repo</span>
			<span aria-hidden="true" class="flex size-6 items-center">
				<GitHubIcon />
			</span>
		</Button>

		{#if project.demo}
			<Button href={project.demo} target="_blank" rel="noopener noreferrer">
				<span>Web</span>
				<ArrowUpRight />
			</Button>
		{/if}
	</Card.Footer>
</Card.Root>
