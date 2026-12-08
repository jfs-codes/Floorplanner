<script>
  import { onMount } from "svelte";
  import { fetchGet, fetchDelete, fetchPatch, fetchPost } from "../../util/fetch.js";
  import toast from "svelte-french-toast";

  let projects = $state([]);

  let projectTitle = $state("");

  let updatingProjectId = $state(null);
  let updatedTitle = $state("");

  onMount(async () => {
    const result = await fetchGet("/api/projects");

    projects = result.data;
  });

  async function createProject(event) {
    event.preventDefault();

    const result = await fetchPost("/api/projects", { title: projectTitle });

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      projects.push(result.data);
      projectTitle = "";
    }
  }

  function startUpdating(id, title) {
    updatingProjectId = id;
    updatedTitle = title;
  }

  async function renameProject(event) {
    event.preventDefault();

    const result = await fetchPatch(`/api/projects/${updatingProjectId}`, { title: updatedTitle });

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      projects = projects.map((project) => (project.id === updatingProjectId ? result.data : project));
      updatingProjectId = null;
    }
  }

  async function deleteProject(id) {
    const result = await fetchDelete(`/api/projects/${id}`);

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      projects = projects.filter((project) => project.id !== id);
      toast.success("Project deleted");
    }
  }
</script>

<form onsubmit={createProject}>
  <input bind:value={projectTitle} placeholder="Untitled project" />
  <button>Add project</button>
</form>

<ul>
  {#each projects as project (project.id)}
    <li>
      {#if updatingProjectId === project.id}
        <form onsubmit={renameProject}>
          <input bind:value={updatedTitle} />
          <button>Save</button>
        </form>
      {:else}
        <button onclick={() => (location.href = `/projects/${project.id}`)}>{project.title}</button>
        <button onclick={() => deleteProject(project.id)}>Delete</button>
        <button onclick={() => startUpdating(project.id, project.title)}>Rename</button>
      {/if}
    </li>
  {/each}
</ul>
