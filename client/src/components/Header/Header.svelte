<script>
  import { navigate } from "svelte-routing";
  import '../../assets/css/header.css';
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

<div class="header">
  {#if isLoggedIn}
    <button class="header-button" onclick={logout}>Log out</button>
  {:else}
    <button class="header-button" onclick={login}>Log in</button>
  {/if}
</div>
