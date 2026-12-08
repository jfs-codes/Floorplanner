<script>
  import { SCALE } from "../../util/scale.js";
  import "../../assets/css/furniture.css";

  const { item } = $props();
</script>

<div
  class="furniture"
  style="left: {item.x_position * SCALE}px; top: {item.y_position * SCALE}px; width: {item.width *
    SCALE}px; height: {item.length * SCALE}px; background-color: {item.color}"
>
  {item.title}
</div>
