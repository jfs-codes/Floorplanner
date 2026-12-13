<script>
  import { onMount } from "svelte";
  import { navigate } from "svelte-routing";
  import toast from "svelte-french-toast";
  import "../../assets/css/editor.css";
  import { fetchGet, fetchPatch, fetchPost } from "../../util/fetch.js";
  import { socket } from "../../util/socket.js";
  import { setUpSocketListeners } from "../../util/socketListeners.js";
  import { rooms } from "../../stores/roomsStore.js";
  import { furniture } from "../../stores/furnitureStore.js";
  import ProjectList from "../../components/ProjectList/ProjectList.svelte";
  import Floorplan from "../../components/Floorplan/Floorplan.svelte";
  import Header from "../../components/Header/Header.svelte";
  import FurnitureCatalog from "../../components/FurnitureCatalog/FurnitureCatalog.svelte";
  import SelectionPanel from "../../components/SelectionPanel/SelectionPanel.svelte";

  const { projectId } = $props();

  let isLoggedIn = $state(false);

  let project = $state({});

  let isSharing = $state(false);
  let shareEmailInput = $state("");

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

      setUpSocketListeners();

      socket.on("server-sends-updated-project", (updatedProject) => {
        project = updatedProject;
        projectTitleInput = updatedProject.title;
      });
    }

    const sessionResult = await fetchGet("/api/auth/session");

    if (sessionResult.data) {
      isLoggedIn = true;
    }

    if (projectId) {
      const projectResult = await fetchGet(`/api/projects/${projectId}`);

      if (!projectResult.data) {
        toast.error(result.errorMessage);
        return;
      }

      project = projectResult.data;
      projectTitleInput = project.title;

      await rooms.load(projectId);
      await furniture.load(projectId);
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

    const foundFurniture = $furniture.find((item) => item.id === selectedFurnitureId);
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
    furniture.add(presetId);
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

  async function deleteRoom(id) {
    await rooms.remove(id);
    selectedRoomId = null;
  }

  async function deleteFurniture(id) {
    await furniture.remove(id);
    selectedFurnitureId = null;
  }

  function toggleCatalog() {
    isCatalogOpen = !isCatalogOpen;
  }

  function toggleSharing() {
    isSharing = !isSharing;
  }

  async function shareProject(event) {
    event.preventDefault();

    const result = await fetchPost(`/api/projects/${projectId}/collaborators`, { email: shareEmailInput });

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      toast.success("Project shared with " + result.data.email);
      shareEmailInput = "";
    }
  }
</script>

<div class="editor">
  <Header {isLoggedIn} />

  {#if projectId}
    <button class="sharing-button" onclick={toggleSharing}><img src="/icons/share.svg" alt="" />Share</button>
  {/if}

  {#if isSharing}
    <form class="share-form" onsubmit={shareProject}>
      <input type="email" bind:value={shareEmailInput} placeholder="name@example.com" />
      <button>Share</button>
    </form>
  {/if}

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

    {#if $rooms.find((room) => room.id === selectedRoomId)}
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
    {:else if $furniture.find((item) => item.id === selectedFurnitureId)}
      <SelectionPanel
        bind:itemTitleInput
        bind:lengthInput
        bind:widthInput
        bind:colorInput
        item={$furniture.find((item) => item.id === selectedFurnitureId)}
        isFurniture={true}
        onSavePreset={savePreset}
        onPreview={furniture.preview}
        onUpdate={furniture.edit}
        onClose={deselect}
        onDelete={deleteFurniture}
      />
    {/if}
    <Floorplan
      {projectId}
      rooms={$rooms}
      furniture={$furniture}
      {selectedRoomId}
      {selectedFurnitureId}
      {isSnapping}
      onSelectRoom={selectRoom}
      onSelectFurniture={selectFurniture}
      onMoveRoom={rooms.edit}
      onMoveFurniture={furniture.edit}
      onDeselect={deselect}
    />
  </main>
</div>

{#if isLoggedIn}
  <ProjectList />
{/if}
