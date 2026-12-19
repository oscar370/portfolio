<script>
  import Avatar from "$lib/components/Avatar.svelte";
  import Languages from "$lib/components/Languages.svelte";
  import Projects from "$lib/components/Projects.svelte";
  import SchoolProjects from "$lib/components/SchoolProjects.svelte";
  import Tools from "$lib/components/Tools.svelte";
</script>

<nav class="navbar">
  <ul class="flex w-full items-center justify-end">
    <li>
      <Languages />
    </li>
  </ul>
</nav>

<main class="container mx-auto space-y-6 py-2">
  <Avatar />

  <Projects />

  <Tools />

  <SchoolProjects />
</main>
