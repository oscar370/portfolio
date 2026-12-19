<script lang="ts">
  import { getLocale, setLocale, type Locale } from "$lib/paraglide/runtime";

  const locale = getLocale();
</script>

<select
  aria-label="Language"
  class="select"
  onchange={(e) => setLocale(e.currentTarget.value as Locale)}
>
  <option value="es" selected={"es" === locale}>Español</option>
  <option value="en" selected={"en" === locale}>English</option>
</select>
