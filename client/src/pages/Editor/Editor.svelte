<script>
  import { onMount } from "svelte";
  import { navigate } from "svelte-routing";
  import toast from "svelte-french-toast";
  import "../../assets/css/editor.css";
  import { socket } from "../../util/socket.js";
  import { fetchGet, fetchPatch, fetchPost, fetchDelete } from "../../util/fetch.js";
  import { rooms } from "../../stores/roomsStore.js";
  import ProjectList from "../../components/ProjectList/ProjectList.svelte";
  import Floorplan from "../../components/Floorplan/Floorplan.svelte";
  import Header from "../../components/Header/Header.svelte";
  import FurnitureCatalog from "../../components/FurnitureCatalog/FurnitureCatalog.svelte";
  import SelectionPanel from "../../components/SelectionPanel/SelectionPanel.svelte";

  const { projectId } = $props();

  let isLoggedIn = $state(false);

  let project = $state({});
  let furniture = $state([]);

  let isCatalogOpen = $state(false);
  let isSnapping = $state(true);

  let selectedRoomId = $state(null);
  let selectedFurnitureId = $state(null);

  let projectTitleInput = $state("");
  let itemTitleInput = $state("");
  let lengthInput = $state(0);
  let widthInput = $state(0);
  let colorInput = $state("");

  onMount(async () => {
    if (projectId) {
      socket.emit("client-joins-project", { projectId });

      socket.on("server-sends-room", (newRoom) => {
        rooms.set([...$rooms, newRoom]);
      });

      socket.on("server-sends-furniture", (newFurniture) => {
        furniture.push(newFurniture);
      });

      socket.on("server-sends-updated-project", (updatedProject) => {
        project = updatedProject;
        projectTitleInput = updatedProject.title;
      });

      socket.on("server-sends-updated-room", (updatedRoom) => {
        rooms.set($rooms.map((room) => (room.id === updatedRoom.id ? updatedRoom : room)));
      });

      socket.on("server-sends-updated-furniture", (updatedFurniture) => {
        furniture = furniture.map((item) => (item.id === updatedFurniture.id ? updatedFurniture : item));
      });

      socket.on("server-sends-deleted-room", (deletedRoomId) => {
        rooms.set($rooms.filter((room) => room.id !== deletedRoomId));
        if (selectedRoomId === deletedRoomId) {
          deselect();
        }
      });

      socket.on("server-sends-deleted-furniture", (deletedFurnitureId) => {
        furniture = furniture.filter((item) => item.id !== deletedFurnitureId);
        if (selectedFurnitureId === deletedFurnitureId) {
          deselect();
        }
      });
    }

    const sessionResult = await fetchGet("/api/auth/session");

    if (sessionResult.data) {
      isLoggedIn = true;
    }

    if (projectId) {
      const projectResult = await fetchGet(`/api/projects/${projectId}`);
      await rooms.load(projectId);
      const furnitureResult = await fetchGet(`/api/projects/${projectId}/furniture`);

      project = projectResult.data;
      projectTitleInput = project.title;
      furniture = furnitureResult.data;
    }
  });

  function selectRoom(id) {
    selectedRoomId = id;
    selectedFurnitureId = null;

    const foundRoom = $rooms.find((room) => room.id === selectedRoomId);
    itemTitleInput = foundRoom.title;
    lengthInput = foundRoom.length;
    widthInput = foundRoom.width;
    colorInput = foundRoom.color;
  }

  function selectFurniture(id) {
    selectedFurnitureId = id;
    selectedRoomId = null;

    const foundFurniture = furniture.find((item) => item.id === selectedFurnitureId);
    itemTitleInput = foundFurniture.title;
    lengthInput = foundFurniture.length;
    widthInput = foundFurniture.width;
    colorInput = foundFurniture.color;
  }

  function deselect() {
    selectedRoomId = null;
    selectedFurnitureId = null;
  }

  async function createProject() {
    const result = await fetchPost(`/api/projects`, { title: projectTitleInput });

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      return result.data;
    }
  }

  async function addRoom() {
    if (!projectId) {
      const newProject = await createProject();

      if (!newProject) return;

      const result = await fetchPost(`/api/projects/${newProject.id}/rooms`, {});

      if (!result.data) {
        toast.error(result.errorMessage);
      } else {
        navigate(`/projects/${newProject.id}`);
      }
      return;
    }
    rooms.add();
  }

  async function addFurniture(presetId) {
    if (!projectId) {
      const newProject = await createProject();

      if (!newProject) return;

      const result = await fetchPost(`/api/projects/${newProject.id}/furniture`, { preset_id: presetId });

      if (!result.data) {
        toast.error(result.errorMessage);
      } else {
        navigate(`/projects/${newProject.id}`);
      }
      return;
    }

    const result = await fetchPost(`/api/projects/${projectId}/furniture`, { preset_id: presetId });

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      furniture.push(result.data);

      socket.emit("client-adds-furniture", { projectId, furniture: result.data });
    }
  }

  async function savePreset(item) {
    const result = await fetchPost(`/api/furniture-presets`, {
      title: item.title,
      color: item.color,
      type: item.type,
      length: item.length,
      width: item.width,
    });

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      toast.success("Preset saved");
    }
  }

  async function renameProject() {
    if (!projectId) {
      const newProject = await createProject();

      if (!newProject) return;

      navigate(`/projects/${newProject.id}`);

      return;
    }

    const result = await fetchPatch(`/api/projects/${projectId}`, { title: projectTitleInput });

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      project = result.data;
      projectTitleInput = project.title;

      socket.emit("client-updates-project", { projectId, project: result.data });
    }
  }

  async function updateFurniture(id, changes) {
    const result = await fetchPatch(`/api/projects/${projectId}/furniture/${id}`, changes);

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      furniture = furniture.map((item) => (item.id === id ? result.data : item));

      socket.emit("client-updates-furniture", { projectId, furniture: result.data });
    }
  }

  function previewFurniture(id, changes) {
    furniture = furniture.map((item) => (item.id === id ? { ...item, ...changes } : item));
  }

  async function deleteRoom(id) {
    await rooms.remove(id);
    selectedRoomId = null;
  }

  async function deleteFurniture(id) {
    const result = await fetchDelete(`/api/projects/${projectId}/furniture/${id}`);

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      furniture = furniture.filter((item) => item.id !== id);
      toast.success("Furniture deleted");

      socket.emit("client-deletes-furniture", { projectId, id });
    }
    selectedFurnitureId = null;
  }

  function toggleCatalog() {
    isCatalogOpen = !isCatalogOpen;
  }
</script>

<div class="editor">
  <Header {isLoggedIn} />

  <aside class="catalog-sidebar" class:open={isCatalogOpen}>
    {#if isCatalogOpen}
      <button onclick={toggleCatalog}>X</button>
      <FurnitureCatalog onPick={addFurniture} />
    {:else}
      <button class="catalog-button" onclick={toggleCatalog}>Catalog</button>
    {/if}
  </aside>

  <button class="add-room-button" onclick={addRoom}>+ Add room</button>

  <main class="editor-main">
    <input
      class="project-title"
      bind:value={projectTitleInput}
      onchange={renameProject}
      placeholder="Untitled project"
    />

    <div class="snap-toggle">
      <label class="switch">
        <input type="checkbox" bind:checked={isSnapping} />
        <span class="slider"></span>
      </label>

      <span>Snap to grid</span>
    </div>

    {#if selectedRoomId}
      <SelectionPanel
        bind:itemTitleInput
        bind:lengthInput
        bind:widthInput
        bind:colorInput
        item={$rooms.find((room) => room.id === selectedRoomId)}
        onPreview={rooms.preview}
        onUpdate={rooms.edit}
        onClose={deselect}
        onDelete={deleteRoom}
      />
    {:else if selectedFurnitureId}
      <SelectionPanel
        bind:itemTitleInput
        bind:lengthInput
        bind:widthInput
        bind:colorInput
        item={furniture.find((item) => item.id === selectedFurnitureId)}
        isFurniture={true}
        onSavePreset={savePreset}
        onPreview={previewFurniture}
        onUpdate={updateFurniture}
        onClose={deselect}
        onDelete={deleteFurniture}
      />
    {/if}
    <Floorplan
      rooms={$rooms}
      {furniture}
      {selectedRoomId}
      {selectedFurnitureId}
      {isSnapping}
      onSelectRoom={selectRoom}
      onSelectFurniture={selectFurniture}
      onMoveRoom={rooms.edit}
      onMoveFurniture={updateFurniture}
      onDeselect={deselect}
    />
  </main>
</div>

{#if isLoggedIn}
  <ProjectList />
{/if}
