<script>
	import { Button } from '$lib/components/ui/button';
	import { socialMedia } from '../data/social-media';
</script>

<div class="flex-1">
	<h1 class="text-2xl font-bold">Oscar Daniel Godinez Avalos</h1>
	<p class="text-sm">
		Desarrollador Web enfocado en arquitecturas eficientes con React, Next.js, .NET (EF), Rust y
		Svelte
	</p>

	<div class="mt-1 space-x-1">
		{#each socialMedia as media}
			{@const Icon = media.icon}
			<Button
				aria-label={media.aria}
				variant="ghost"
				href={media.link}
				target="_blank"
				rel="noopener noreferrer"
			>
				<Icon />
			</Button>
		{/each}
	</div>
</div>
