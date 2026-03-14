<script lang="ts">
  import './layout.css';
  import favicon from '$lib/assets/favicon.svg';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <title>The Met Inventory Pages</title>
</svelte:head>

<div class="min-h-screen bg-[#ececec] text-slate-950">
  <header class="bg-[#ff0000] text-white">
    <div class="mx-auto max-w-[1400px] px-14 py-10">
      <h1 class="text-6xl font-normal tracking-tight md:text-7xl">The Met Inventory Pages</h1>
      <nav class="mt-10 flex flex-wrap gap-10 text-[2rem] font-semibold md:text-[2.1rem]">
        <a href="/" class="hover:underline">Home</a>
        <a href="/wheat-field" class="hover:underline">Wheat Field with Cypresses</a>
        <a href="/washington" class="hover:underline">Washington Crossing the Delaware</a>
      </nav>
    </div>
  </header>

  {@render children()}
</div>
