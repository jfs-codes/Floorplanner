<script>
  import "../../assets/css/selection-panel.css";
  import { rotate } from "../../util/rotate.js";

  let {
    item,
    itemTitleInput = $bindable(),
    lengthInput = $bindable(),
    widthInput = $bindable(),
    colorInput = $bindable(),
    onSavePreset,
    onPreviewTitle,
    onRename,
    onPreviewSize,
    onResize,
    onPreviewColor,
    onRecolor,
    onRotate,
    onDelete,
    onClose,
  } = $props();
</script>

<div class="selection-panel">
  <input
    class="title-input"
    bind:value={itemTitleInput}
    oninput={() => onPreviewTitle(item.id, ietmTitleInput)}
    onchange={() => onRename(item.id, itemTitleInput)}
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

  <input
    type="color"
    bind:value={colorInput}
    oninput={() => onPreviewColor(item.id, colorInput)}
    onchange={() => onRecolor(item.id, colorInput)}
  />

  {#if onRotate}
    <button onclick={() => onRotate(item.id, rotate(item.rotation))}>Rotate 90°</button>
  {/if}

  {#if onSavePreset}
    <button onclick={() => onSavePreset(item)}>Save preset</button>
  {/if}

  <button onclick={() => onDelete(item.id)}>Delete</button>

  <button onclick={onClose}>Close</button>
</div>
