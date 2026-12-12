<script>
  let { item, lengthInput = $bindable(), widthInput = $bindable(), onResize, onDelete, onClose } = $props();
</script>

<div class="selection-panel">
  <h3>{item.title}</h3>
  <label>Length in cm <input type="number" bind:value={lengthInput} /></label>
  <label>Width in cm <input type="number" bind:value={widthInput} /></label>
  <button onclick={() => onResize(item.id, lengthInput, widthInput)}>Save size</button>
  <button onclick={() => onDelete(item.id)}>Delete</button>
  <button onclick={onClose}>Close</button>
</div>
