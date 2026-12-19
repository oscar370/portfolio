<script>
  /* eslint-disable svelte/no-navigation-without-resolve */
  import { m } from "$lib/paraglide/messages";
  import { ArrowUpRight, ChevronDown } from "@lucide/svelte";
  import { quintOut } from "svelte/easing";
  import { slide } from "svelte/transition";
  import { projects } from "../data/projects";
  import Github from "./icons/Github.svelte";

  let limit = $state(3);
  let projectsSorted = $derived(
    projects
      .slice()
      .sort((a, b) => a.order - b.order)
      .slice(0, limit),
  );

  function handleLoadMore() {
    limit += 3;
  }

  function handleResetLimit() {
    limit = 3;
  }
</script>

<section class="space-y-2">
  <div class="flex items-center justify-between">
    <h2 class="mb-0 text-lg font-bold">{m.projects()}</h2>
    {#if limit > 3}
      <button class="btn btn-ghost" onclick={handleResetLimit}>
        <ChevronDown />
        <span>{m.dropdown()}</span>
      </button>
    {/if}
  </div>

  <div class="flex w-full justify-center">
    <ul class="grid grid-cols-1 gap-2 md:grid-cols-3">
      {#each projectsSorted as project (project.name)}
        <li transition:slide={{ duration: 300, easing: quintOut, axis: "y" }}>
          <div class="card h-full bg-base-200 shadow-sm">
            <figure>
              <img class="aspect-[4/3] w-full object-cover" src={project.image} alt="Project" />
            </figure>
            <div class="card-body">
              <div class="card-title justify-between text-sm font-bold">
                <span class="min-w-0 break-words">{project.name}</span>

                <div class="flex flex-wrap gap-1">
                  {#each project.badges as badge, i (i)}
                    {@const Icon = badge}
                    <div class="size-5">
                      <Icon />
                    </div>
                  {/each}
                </div>
              </div>
              <p class="text-sm text-base-content/70">{project.description}</p>
              <div class="card-actions justify-end">
                <a href={project.repo} class="btn btn-neutral btn-sm" target="_blank">
                  <Github />
                  <span>Repo</span>
                </a>

                {#if project.demo}
                  <a class="btn btn-neutral btn-sm" href={project.demo} target="_blank">
                    <ArrowUpRight />
                    <span>Web</span>
                  </a>
                {/if}
              </div>
            </div>
          </div>
        </li>
      {/each}
    </ul>
  </div>

  {#if projectsSorted.length >= limit}
    <div class="flex w-full justify-center">
      <button class="btn" onclick={handleLoadMore}>{m.show_more()}</button>
    </div>
  {/if}
</section>
