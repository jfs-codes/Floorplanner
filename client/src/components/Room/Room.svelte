<script>
  import { SCALE } from "../../util/scale.js";
  import "../../assets/css/room.css";

  const { room } = $props();
</script>

<div
  class="room"
  style="left: {room.x_position * SCALE}px; top: {room.y_position * SCALE}px; width: {room.width *
    SCALE}px; height: {room.length * SCALE}px; background-color: {room.color}"
>
  {room.title}
</div>
