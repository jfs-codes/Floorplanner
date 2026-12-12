<script>
  import "../../assets/css/selection-panel.css";
  import { rotate } from "../../util/rotate.js";

  let {
    item,
    titleInput = $bindable(),
    lengthInput = $bindable(),
    widthInput = $bindable(),
    onSavePreset,
    onPreviewTitle,
    onRename,
    onPreviewSize,
    onResize,
    onRotate,
    onDelete,
    onClose,
  } = $props();
</script>

<div class="selection-panel">
  <input
    class="title-input"
    bind:value={titleInput}
    oninput={() => onPreviewTitle(item.id, titleInput)}
    onchange={() => onRename(item.id, titleInput)}
  />

  <label>
    Length in cm <input
      type="number"
      bind:value={lengthInput}
      oninput={() => onPreviewSize(item.id, lengthInput, widthInput)}
      onchange={() => onResize(item.id, lengthInput, widthInput)}
    />
  </label>
  <label>
    Width in cm <input
      type="number"
      bind:value={widthInput}
      oninput={() => onPreviewSize(item.id, lengthInput, widthInput)}
      onchange={() => onResize(item.id, lengthInput, widthInput)}
    />
  </label>

  {#if onRotate}
    <button onclick={() => onRotate(item.id, rotate(item.rotation))}>Rotate 90°</button>
  {/if}

  {#if onSavePreset}
    <button onclick={() => onSavePreset(item)}>Save preset</button>
  {/if}

  <button onclick={() => onDelete(item.id)}>Delete</button>

  <button onclick={onClose}>Close</button>
</div>
