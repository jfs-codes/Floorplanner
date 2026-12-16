<script>
  import { onMount } from "svelte";
  import toast from "svelte-french-toast";
  import { fetchGet, fetchDelete } from "../../util/fetch.js";
  import "../../assets/css/catalog.css";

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

<div class="preset-grid">
  {#each presets.filter((preset) => !preset.owner_id) as preset (preset.id)}
    <div class="preset-tile">
      <button class="preset-pick" onclick={() => onPick(preset.id)}>
        {preset.title}
        <span>{preset.width} × {preset.length} cm</span>
      </button>
    </div>
  {/each}
</div>

<h4>My presets</h4>
<div class="preset-grid">
  {#each presets.filter((preset) => preset.owner_id) as preset (preset.id)}
    <div class="preset-tile">
      <button class="preset-pick" onclick={() => onPick(preset.id)}>
        {preset.title}
        <span>{preset.width} × {preset.length} cm</span>
      </button>
      <button class="preset-delete" onclick={() => deletePreset(preset.id)}>×</button>
    </div>
  {/each}
</div>
