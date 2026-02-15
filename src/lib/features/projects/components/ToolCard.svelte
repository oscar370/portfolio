<script lang="ts">
	import GitHubIcon from '$lib/components/icons/GitHubIcon.svelte';
	import { Button } from '$lib/components/ui/button';
	import * as Item from '$lib/components/ui/item';
	import type { Tool } from '$lib/types';
	import { ArrowUpRight } from '@lucide/svelte';

	type Props = {
		tool: Tool;
	};

	let { tool }: Props = $props();
</script>

<Item.Root class="h-full w-full" variant="outline">
	<Item.Content>
		<Item.Title>{tool.name}</Item.Title>
		<Item.Description>{tool.description}</Item.Description>
	</Item.Content>
	<Item.Actions>
		<Button href={tool.repo} target="_blank" rel="noopener noreferrer">
			<span>Repo</span>
			<GitHubIcon />
		</Button>

		{#if tool.demo}
			<Button href={tool.demo} target="_blank" rel="noopener noreferrer">
				<span>Web</span>
				<ArrowUpRight />
			</Button>
		{/if}
	</Item.Actions>
	<Item.Footer>
		{#each tool.badges as badge}
			{@const Icon = badge}
			<div class="size-5">
				<Icon />
			</div>
		{/each}
	</Item.Footer>
</Item.Root>
