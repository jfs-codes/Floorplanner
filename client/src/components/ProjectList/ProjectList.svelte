<script>
  import { onMount } from "svelte";
  import { fetchGet } from "../../util/fetch.js";

  let projects = $state([]);

  onMount(async () => {
    const result = await fetchGet("/api/projects");

    projects = result.data;
  });
</script>

<ul>
  {#each projects as project (project.id)}
    <li><button onclick={() => location.href=`/projects/${project.id}`}>{project.title}</button></li>
  {/each}
</ul>
