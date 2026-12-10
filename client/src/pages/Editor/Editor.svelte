<script>
  import { onMount } from "svelte";
  import toast from "svelte-french-toast";
  import { fetchGet, fetchPatch, fetchPost, fetchDelete } from "../../util/fetch.js";
  import ProjectList from "../../components/ProjectList/ProjectList.svelte";
  import Floorplan from "../../components/Floorplan/Floorplan.svelte";
  import Header from "../../components/Header/Header.svelte";
  import FurnitureCatalog from "../../components/FurnitureCatalog/FurnitureCatalog.svelte";

  const { projectId } = $props();

  let isLoggedIn = $state(false);
  let rooms = $state([]);
  let furniture = $state([]);

  let selectedRoomId = $state(null);
  let selectedFurnitureId = $state(null);

  onMount(async () => {
    const sessionResult = await fetchGet("/api/auth/session");

    if (sessionResult.data) {
      isLoggedIn = true;
    }

    if (projectId) {
      const roomResult = await fetchGet(`/api/projects/${projectId}/rooms`);
      const furnitureResult = await fetchGet(`/api/projects/${projectId}/furniture`);

      rooms = roomResult.data;
      furniture = furnitureResult.data;
    }
  });

  async function addRoom() {
    const result = await fetchPost(`/api/projects/${projectId}/rooms`, {});

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      rooms.push(result.data);
    }
  }

  async function addFurniture(presetId) {
    const result = await fetchPost(`/api/projects/${projectId}/furniture`, { preset_id: presetId });

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      furniture.push(result.data);
    }
  }

  function selectRoom(id) {
    selectedRoomId = id;
    selectedFurnitureId = null;
  }

  function selectFurniture(id) {
    selectedFurnitureId = id;
    selectedRoomId = null;
  }

  function deselect() {
    selectedRoomId = null;
    selectedFurnitureId = null;
  }

  async function moveRoom(id, x, y) {
    const result = await fetchPatch(`/api/projects/${projectId}/rooms/${id}`, { x_position: x, y_position: y });

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      rooms = rooms.map((room) => (room.id === id ? result.data : room));
    }
  }

  async function moveFurniture(id, x, y) {
    const result = await fetchPatch(`/api/projects/${projectId}/furniture/${id}`, { x_position: x, y_position: y });

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      furniture = furniture.map((item) => (item.id === id ? result.data : item));
    }
  }

  async function deleteRoom(id) {
    const result = await fetchDelete(`/api/projects/${projectId}/rooms/${id}`);

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      rooms = rooms.filter((room) => room.id !== id);
      toast.success("Room deleted");
    }
  }

  async function deleteFurniture(id) {
    const result = await fetchDelete(`/api/projects/${projectId}/furniture/${id}`);

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      furniture = furniture.filter((item) => item.id !== id);
      toast.success("Furniture deleted");
    }
  }
</script>

<Header {isLoggedIn} />

{#if projectId}
  <h1>Project {projectId}</h1>
  <button onclick={addRoom}>Add room</button>
  <FurnitureCatalog onPick={addFurniture} />
{:else}
  <h1>New Project</h1>
{/if}

{#if isLoggedIn}
  <h2>My Projects</h2>
  <ProjectList />
{/if}

<Floorplan
  {rooms}
  {furniture}
  {selectedRoomId}
  {selectedFurnitureId}
  onSelectRoom={selectRoom}
  onSelectFurniture={selectFurniture}
  onDeselect={deselect}
  onMoveRoom={moveRoom}
  onMoveFurniture={moveFurniture}
  onDeleteRoom={deleteRoom}
  onDeleteFurniture={deleteFurniture}
/>
