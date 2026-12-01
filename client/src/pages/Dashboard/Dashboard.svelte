<script>
  import { onMount } from "svelte";
  import { navigate } from "svelte-routing";
  import { fetchGet, fetchPost } from "../../util/fetch.js";

  let isLoggedIn = $state(false);

  onMount(async () => {
    const result = await fetchGet("/api/auth/session");

    if (result.data) {
      isLoggedIn = true;
    } else {
      navigate("/login");
    }
  });

  async function logout() {
    await fetchPost("/api/auth/logout", {});
    navigate("/login");
  }
</script>

{#if isLoggedIn}
  <h1>Dashboard</h1>
  <button class="button" onclick={logout}>Log out</button>
{/if}
