<script lang="ts">
  import { Globe } from "@lucide/svelte";
  import { getLocale, setLocale } from "$lib/paraglide/runtime";

  const locale = getLocale();
</script>

<button
  class="btn btn-circle btn-ghost btn-sm"
  style="anchor-name:--lang-anchor"
  popovertarget="lang-popover"
  aria-label="Language"
>
  <Globe size={16} />
</button>

<ul
  class="menu dropdown w-36 rounded-box border border-base-content/10 bg-base-100 p-2 shadow-lg"
  style="position-anchor:--lang-anchor"
  popover
  id="lang-popover"
>
  <li>
    <button class:active={locale === "es"} onclick={() => setLocale("es")}>Español</button>
  </li>
  <li>
    <button class:active={locale === "en"} onclick={() => setLocale("en")}>English</button>
  </li>
</ul>
