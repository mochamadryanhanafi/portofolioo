<script lang="ts">
  import '../app.css';
  import Navbar from '$lib/components/Navbar.svelte';
  import Footer from '$lib/components/Footer.svelte';

  let { children, data } = $props();
</script>

<div class="flex min-h-screen flex-col">
  <Navbar siteContent={data.siteContent} />
  <main class="flex-1">
    {@render children()}
  </main>
  <Footer siteContent={data.siteContent} />
</div>
