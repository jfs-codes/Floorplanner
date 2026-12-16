<script>
  import { onMount } from "svelte";
  import toast from "svelte-french-toast";
  import { navigate } from "svelte-routing";
  import { fetchDelete, fetchGet } from "../../util/fetch.js";
  import Header from "../../components/Header/Header.svelte";

  let email = $state("");
  let showDeleteConfirmation = $state(false);

  onMount(async () => {
    const result = await fetchGet("/api/auth/session");

    if (!result.data) {
      toast.error(result.errorMessage);
      navigate("/login");
    } else {
      email = result.data.email;
    }
  });

  async function deleteAccount() {
    const result = await fetchDelete("/api/auth/account");

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      toast.success(result.data);
      navigate("/");
    }
  }
</script>

<Header showLogo={true} />

<div class="page">
  <h1>Account</h1>

  <p>Logged in as {email}</p>

  <button class="button" onclick={() => (showDeleteConfirmation = true)}>Delete account</button>

  {#if showDeleteConfirmation}
    <p>This permanently deletes your account and projects, including projects you have shared with others.</p>
    <button class="button danger-button" onclick={deleteAccount}>Yes, delete my account</button>
    <button class="button" onclick={() => (showDeleteConfirmation = false)}>Cancel</button>
  {/if}
</div>
