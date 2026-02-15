<script>
	import profilePicture from '$lib/assets/profile-picture.webp';
	import * as Avatar from '$lib/components/ui/avatar';
</script>

<Avatar.Root class="size-32">
	<Avatar.Image src={profilePicture} alt="profile" />
	<Avatar.Fallback>Foto de Oscar</Avatar.Fallback>
</Avatar.Root>
