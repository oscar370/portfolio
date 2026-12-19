<script lang="ts">
  import { m } from "$lib/paraglide/messages";
  import { ArrowUpRight } from "@lucide/svelte";
  import { tools } from "../data/tools";
  import Github from "./icons/Github.svelte";
</script>

<section class="space-y-2">
  <h2 class="text-lg font-bold">{m.tools()}</h2>

  <div class="flex w-full justify-center">
    <ul class="list w-full space-y-2 rounded-box bg-base-200">
      {#each tools as tool, i (i)}
        <li class="list-row">
          <div class="list-col-grow space-y-2">
            <div>
              <span class="font-bold">{tool.name}</span>
              <p class="text-base-content/70">{tool.description}</p>
            </div>

            <div>
              {#each tool.badges as badge, i (i)}
                {@const Icon = badge}
                <div class="size-5">
                  <Icon />
                </div>
              {/each}
            </div>
          </div>

          <div class="flex gap-2">
            <a class="btn btn-neutral btn-sm" href={tool.repo} target="_blank">
              <Github />
              <span>Repo</span>
            </a>

            {#if tool.demo}
              <a class="btn btn-neutral btn-sm" href={tool.demo} target="_blank">
                <ArrowUpRight />
                <span>Web</span>
              </a>
            {/if}
          </div>
        </li>
      {/each}
    </ul>
  </div>
</section>
