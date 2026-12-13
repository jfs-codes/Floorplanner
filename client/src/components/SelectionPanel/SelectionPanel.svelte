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
    isFurniture,
    onPreview,
    onUpdate,
    onDelete,
    onClose,
  } = $props();
</script>

<div class="selection-panel">
  <input
    class="title-input"
    bind:value={itemTitleInput}
    oninput={() => onPreview(item.id, { title: itemTitleInput })}
    onchange={() => onUpdate(item.id, { title: itemTitleInput })}
  />

  <label>
    Length in cm <input
      type="number"
      bind:value={lengthInput}
      oninput={() => {
        if (lengthInput > 0 && widthInput > 0) onPreview(item.id, { length: lengthInput, width: widthInput });
      }}
      onchange={() => onUpdate(item.id, { length: lengthInput, width: widthInput })}
    />
  </label>
  <label>
    Width in cm <input
      type="number"
      bind:value={widthInput}
      oninput={() => {
        if (lengthInput > 0 && widthInput > 0) onPreview(item.id, { length: lengthInput, width: widthInput });
      }}
      onchange={() => onUpdate(item.id, { length: lengthInput, width: widthInput })}
    />
  </label>

  <input
    type="color"
    bind:value={colorInput}
    oninput={() => onPreview(item.id, { color: colorInput })}
    onchange={() => onUpdate(item.id, { color: colorInput })}
  />

  {#if isFurniture}
    <button onclick={() => onUpdate(item.id, { rotation: rotate(item.rotation) })}>Rotate 90°</button>

    <button onclick={() => onSavePreset(item)}>Save preset</button>
  {/if}

  <button onclick={() => onDelete(item.id)}>Delete</button>

  <button onclick={onClose}>Close</button>
</div>
