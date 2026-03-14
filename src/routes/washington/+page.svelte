<script lang="ts">
  import ArtworkDetail from '$lib/components/ArtworkDetail.svelte';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<ArtworkDetail object={data.object} />
