<script>
  import toast from "svelte-french-toast";
  import { Link } from "svelte-routing";
  import { fetchPost } from "../../util/fetch.js";

  const { onFlip } = $props();

  let email = $state("");
  let password = $state("");

  async function signup(event) {
    event.preventDefault();

    const result = await fetchPost("/api/auth/signup", { email, password });

    if (!result.data) {
      toast.error(result.errorMessage);
    } else {
      toast.success("Account created successfully");
      if (result.errorMessage) {
        toast.error(result.errorMessage);
      }
      onFlip();
    }
  }
</script>

<form onsubmit={signup}>
  <h2>Sign up</h2>

  <fieldset>
    <label for="signup-email">E-mail</label>
    <input type="email" id="signup-email" placeholder="example@example.com" bind:value={email} />

    <label for="signup-password">Password</label>
    <input type="password" id="signup-password" placeholder="********" bind:value={password} />

    <button class="button">Sign up</button>
    <p>By signing up you accept our <Link to="/privacy">privacy policy</Link></p>
  </fieldset>

  <button type="button" class="flip-button" onclick={onFlip}>Already have an account? Log in</button>
</form>
