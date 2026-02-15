<script lang="ts">
	import { Profile } from '$lib/features/profile';
	import { Projects, SchoolProjects, Tools } from '$lib/features/projects';
	import { Heart } from '@lucide/svelte';
</script>

<div class="space-y-4">
	<Profile />

	<Projects />

	<Tools />

	<SchoolProjects />

	<footer class="flex w-full items-center justify-center gap-1 text-sm">
		<p>Sitio construido con Svelte y Shadcn</p>
		<Heart size={12} />
	</footer>
</div>
