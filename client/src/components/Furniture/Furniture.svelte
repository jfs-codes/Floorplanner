<script>
  import { SCALE } from "../../util/scale.js";
  import { snapToGrid } from "../../util/grid.js";
  import "../../assets/css/furniture.css";

  const { item, isSnapping, onMove, onSelect, isSelected } = $props();

  let isDragging = $state(false);
  let startMouseX = 0;
  let startMouseY = 0;
  let offsetX = $state(0);
  let offsetY = $state(0);

  function startDrag(event) {
    isDragging = true;

    startMouseX = event.clientX;
    startMouseY = event.clientY;

    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function drag(event) {
    if (isDragging) {
      offsetX = (event.clientX - startMouseX) / SCALE;
      offsetY = (event.clientY - startMouseY) / SCALE;
    }
  }

  async function stopDrag() {
    isDragging = false;

    if (offsetX !== 0 || offsetY !== 0) {
      await onMove(
        item.id, {
        x_position: isSnapping ? snapToGrid(item.x_position + offsetX) : item.x_position + offsetX,
        y_position: isSnapping ? snapToGrid(item.y_position + offsetY) : item.y_position + offsetY,
        }
      );
    } else {
      onSelect(item.id);
    }
    offsetX = 0;
    offsetY = 0;
  }
</script>

<div
  class="furniture {item.type}"
  class:selected={isSelected}
  class:dragging={isDragging}
  role="button"
  tabindex="0"
  style="left: {(item.x_position + offsetX) * SCALE}px; top: {(item.y_position + offsetY) *
    SCALE}px; width: {item.width * SCALE}px; height: {item.length * SCALE}px; background-color: {item.color}; 
    transform: rotate({item.rotation}deg);"
  onpointerdown={startDrag}
  onpointermove={drag}
  onpointerup={stopDrag}
>
  {item.title}
</div>
