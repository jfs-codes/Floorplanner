<script>
  import { onMount } from "svelte";
  import toast from "svelte-french-toast";
  import { fetchGet, fetchDelete } from "../../util/fetch.js";

  const { onPick } = $props();

  let presets = $state([]);

  onMount(async () => {
    const result = await fetchGet("/api/furniture-presets");

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      presets = result.data;
    }
  });

  async function deletePreset(id) {
    const result = await fetchDelete(`/api/furniture-presets/${id}`);

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      presets = presets.filter((preset) => preset.id !== id);
      toast.success("Preset deleted");
    }
  }
</script>

{#each presets as preset (preset.id)}
  <button onclick={() => onPick(preset.id)}>{preset.title}</button>
  {#if preset.owner_id}
    <button onclick={() => deletePreset(preset.id)}>Delete</button>
  {/if}
{/each}
