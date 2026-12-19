<script lang="ts">
  /* eslint-disable svelte/no-navigation-without-resolve */
  import { m } from "$lib/paraglide/messages";
  import { ArrowUpRight } from "@lucide/svelte";
  import { schoolProjects } from "../data/school-projects";
  import Github from "./icons/Github.svelte";

  let projectsSorted = schoolProjects.slice().sort((a, b) => a.order - b.order);
</script>

<section class="space-y-2">
  <div class="flex items-center justify-between">
    <h2 class="mb-0 text-lg font-bold">{m.school_projects()}</h2>
  </div>

  <div class="flex w-full justify-center">
    <ul class="grid grid-cols-1 gap-2 md:grid-cols-3">
      {#each projectsSorted as project (project.name)}
        <li>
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
                <a class="btn btn-neutral btn-sm" href={project.repo} target="_blank">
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
</section>
