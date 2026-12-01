<script>
    import "../../assets/css/auth.css";
    import Login from "../../components/Login/Login.svelte";
    import Signup from "../../components/Signup/Signup.svelte";

    let flipped = $state(false);
</script>

<div class="auth-container">
  <div class="auth-card" class:flipped>
    <div class="auth-side auth-side-login" inert={flipped}>
      <Login onFlip={() => (flipped = true)} />
    </div>

    <div class="auth-side auth-side-signup" inert={!flipped}>
      <Signup onFlip={() => (flipped = false)} />
    </div>
  </div>
</div>