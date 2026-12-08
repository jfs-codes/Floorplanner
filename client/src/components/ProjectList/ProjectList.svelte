<script>
  import { onMount } from "svelte";
  import { fetchGet, fetchDelete, fetchPatch } from "../../util/fetch.js";
  import toast from "svelte-french-toast";

  let projects = $state([]);
  let updatingProjectId = $state(null);
  let newTitle = $state("");

  onMount(async () => {
    const result = await fetchGet("/api/projects");

    projects = result.data;
  });

  async function deleteProject(id) {
    const result = await fetchDelete(`/api/projects/${id}`);

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      projects = projects.filter((project) => project.id !== id);
    }
  }

  function startUpdating(id, title) {
    updatingProjectId = id;
    newTitle = title;
  }

  async function renameProject(event) {
    event.preventDefault();

    const result = await fetchPatch(`/api/projects/${updatingProjectId}`, { title: newTitle });

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      projects = projects.map((project) => (project.id === updatingProjectId ? result.data : project));
      updatingProjectId = null;
    }
  }
</script>

<ul>
  {#each projects as project (project.id)}
    <li>
      {#if updatingProjectId === project.id}
        <form onsubmit={renameProject}>
          <input bind:value={newTitle} />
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
