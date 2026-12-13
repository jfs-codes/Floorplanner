<script>
  import { SCALE } from "../../util/scale.js";
  import { snapToGrid } from "../../util/grid.js";
  import "../../assets/css/room.css";

  const { room, isSnapping, onMove, onSelect, isSelected } = $props();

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
      await onMove(room.id, {
        x_position: isSnapping ? snapToGrid(room.x_position + offsetX) : room.x_position + offsetX,
        y_position: isSnapping ? snapToGrid(room.y_position + offsetY) : room.y_position + offsetY,
      });
    } else {
      onSelect(room.id);
    }
    offsetX = 0;
    offsetY = 0;
  }
</script>

<div
  class="room"
  class:selected={isSelected}
  class:dragging={isDragging}
  role="button"
  tabindex="0"
  style="left: {(room.x_position + offsetX) * SCALE}px; top: {(room.y_position + offsetY) *
    SCALE}px; width: {room.width * SCALE}px; height: {room.length * SCALE}px; background-color: {room.color}"
  onpointerdown={startDrag}
  onpointermove={drag}
  onpointerup={stopDrag}
>
  {room.title}
</div>
