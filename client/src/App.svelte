<script>
  import { Router, Route } from "svelte-routing";
  import { Toaster } from "svelte-french-toast";
  import Editor from "./pages/Editor/Editor.svelte";
  import Auth from "./pages/Auth/Auth.svelte";
  import Privacy from "./pages/Privacy/Privacy.svelte";
  import Account from "./pages/Account/Account.svelte";
  import Projects from "./pages/Projects/Projects.svelte";
  import Footer from "./components/Footer/Footer.svelte";

  const url = "";
</script>

<Router {url}>
  <Toaster position="bottom-right" />

  <Route path="/"><Editor /></Route>
  <Route path="/login"><Auth /></Route>
  <Route path="/projects/:projectId" let:params><Editor projectId={params.projectId} /></Route>
  <Route path="/projects"><Projects /></Route>
  <Route path="/privacy"><Privacy /></Route>
  <Route path="/account"><Account /></Route>

  <Footer />
</Router>
