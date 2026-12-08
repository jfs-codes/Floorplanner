<script>
  import { navigate } from "svelte-routing";
  import { fetchPost } from "../../util/fetch.js";

  const { isLoggedIn } = $props();

  async function logout() {
    await fetchPost("/api/auth/logout");
    location.href = "/";
  }

  function login() {
    navigate("/login");
  }
</script>

{#if isLoggedIn}
  <button onclick={logout}>Log out</button>
{:else}
  <button onclick={login}>Log in</button>
{/if}
