<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { Input } from '$lib/components/ui/input';
  import type { MetObject, MetSearchResponse } from '$lib/types';

  let searchTerm = $state('');
  let objectIDs = $state<number[]>([]);
  let searched = $state(false);

  async function search() {
    searched = true;
    objectIDs = [];

    const trimmed = searchTerm.trim();
    if (!trimmed) return;

    const response = await fetch(
      `https://collectionapi.metmuseum.org/public/collection/v1/search?q=${encodeURIComponent(trimmed)}`
    );

    if (!response.ok) {
      throw new Error('Search failed');
    }

    const data: MetSearchResponse = await response.json();
    objectIDs = data.objectIDs?.slice(0, 10) ?? [];
  }

  async function getObjectData(id: number): Promise<MetObject> {
    const response = await fetch(
      `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`
    );

    if (!response.ok) {
      throw new Error('Object lookup failed');
    }

    return await response.json();
  }
</script>

<div class="mx-auto max-w-[1100px] bg-white">
  <img src="/met-facade.png" alt="The Metropolitan Museum of Art facade" class="h-auto w-full" />

  <main class="px-12 py-12 text-slate-950">
    <h2 class="text-5xl font-normal leading-tight md:text-[3.2rem]">Welcome to the Met Inventory Info Website</h2>
    <p class="mt-4 text-[2rem] leading-relaxed md:text-[1.6rem]">
      This website displays information on two artworks at the Metropolitan Museum of Art:
    </p>

    <ol class="mt-6 list-decimal space-y-2 pl-8 text-[2rem] leading-relaxed md:text-[1.6rem]">
      <li>
        <a href="/wheat-field" class="text-blue-700 underline hover:text-blue-800">
          Wheat Field with Cypresses by Vincent van Gogh
        </a>
      </li>
      <li>
        <a href="/washington" class="text-blue-700 underline hover:text-blue-800">
          Washington Crossing the Delaware by Emanuel Leutze
        </a>
      </li>
    </ol>

    <p class="mt-6 max-w-[980px] text-[2rem] leading-relaxed md:text-[1.6rem]">
      You can learn about the artist, medium, dimensions, and location of the artworks, and check out more information about them on the official Met website. Enjoy the exploration!
    </p>

    <div class="mt-6 max-w-[520px]">
      <Input
        bind:value={searchTerm}
        placeholder="Search for artworks by keyword (limit 10) ..."
        class="h-14 text-[1.35rem] md:text-xl"
      />
      <div class="mt-4">
        <Button onclick={search} class="h-14 px-6 text-[1.35rem] md:text-xl">Search</Button>
      </div>
    </div>

    {#if objectIDs.length > 0}
      <div class="mt-10 space-y-3 text-[1.9rem] leading-relaxed md:text-[1.5rem]">
        {#each objectIDs as id}
          {#await getObjectData(id)}
            <p class="text-muted-foreground">Loading...</p>
          {:then objectData}
            <p>
              <a href={`/${id}`} class="text-blue-700 underline hover:text-blue-800">{objectData.title}</a>
            </p>
          {:catch}
            <p class="text-red-700">Unable to load result.</p>
          {/await}
        {/each}
      </div>
    {:else if searched}
      <p class="mt-10 text-[1.8rem] text-slate-600 md:text-[1.45rem]">
        No results found. Try searching for "sunflower" or "monet".
      </p>
    {/if}
  </main>
</div>
