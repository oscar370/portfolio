<script lang="ts">
  import ProfilePicture from "$lib/assets/profile-picture.webp";
  import { m } from "$lib/paraglide/messages";
  import MediaLinks from "./MediaLinks.svelte";
</script>

<div class="flex items-center justify-center gap-2">
  <div class="avatar">
    <div class="w-28 rounded-full">
      <img src={ProfilePicture} alt="Developer" />
    </div>
  </div>

  <div>
    <h1 class="text-2xl font-bold">Oscar Daniel Godinez Avalos</h1>
    <p class="text-sm">
      {m.profile()}
    </p>
    <MediaLinks />
  </div>
</div>
