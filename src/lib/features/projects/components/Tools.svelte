<script lang="ts">
	import { tools } from '../data/tools';
	import ToolCard from './ToolCard.svelte';
</script>

<section class="space-y-2">
	<h2 class="text-lg font-bold">Herramientas</h2>

	<div class="flex w-full justify-center">
		<ul class="w-full space-y-2">
			{#each tools as tool}
				<li>
					<ToolCard {tool} />
				</li>
			{/each}
		</ul>
	</div>
</section>
