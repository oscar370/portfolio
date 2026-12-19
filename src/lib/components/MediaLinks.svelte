<script>
  import Languages from "./Languages.svelte";
  import Github from "./icons/Github.svelte";
  import Linkedin from "./icons/Linkedin.svelte";
</script>

<div class="flex">
  <a
    class="btn btn-circle btn-ghost btn-sm"
    aria-label="Github"
    href="https://github.com/oscar370"
    target="_blank"
  >
    <Github />
  </a>
  <a
    aria-label="Github"
    class="btn btn-circle btn-ghost btn-sm"
    href="https://www.linkedin.com/in/oscar-daniel-godinez-avalos-7779863b0"
    target="_blank"
  >
    <Linkedin />
  </a>
  <Languages />
</div>
