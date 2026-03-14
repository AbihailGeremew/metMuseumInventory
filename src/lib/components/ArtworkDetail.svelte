<script lang="ts">
  import type { MetObject } from '$lib/types';

  type Props = {
    object: MetObject;
  };

  let { object }: Props = $props();
</script>

<div class="mx-auto max-w-5xl px-6 py-8 text-slate-950 md:px-10 md:py-10">
  <h1 class="mb-5 text-5xl font-normal leading-tight tracking-tight md:text-6xl">{object.title}</h1>

  <div class="space-y-4 text-xl leading-relaxed md:text-[1.05rem]">
    <p>Medium: {object.medium}</p>
    <p>Dimensions: {object.dimensions}</p>
    <p>Artist Name: {object.artistDisplayName}</p>
    <p>Artist Bio: {object.artistDisplayBio}</p>
    <p>Department: {object.department}</p>
    <p>Repository: {object.repository}</p>
    {#if object.isPublicDomain}
      <p class="flex items-center gap-3">
        <span>Public Domain</span>
        <img
          src="https://licensebuttons.net/p/mark/1.0/88x31.png"
          alt="Public Domain badge"
          class="h-8 w-auto"
        />
      </p>
    {/if}
  </div>

  <div class="mt-6">
    <img
      src={object.primaryImage}
      alt={object.title}
      class="max-h-[950px] w-auto max-w-full object-contain"
    />
  </div>
</div>
