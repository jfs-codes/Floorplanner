<script>
  import { onMount } from "svelte";
  import { fetchGet } from "../../util/fetch.js";

  const { onPick } = $props();

  let presets = $state([]);

  onMount(async () => {
    const result = await fetchGet("/api/furniture-presets");

    presets = result.data;
  });
</script>

{#each presets as preset (preset.id)}
  <button onclick={() => onPick(preset.id)}>{preset.title}</button>
{/each}
