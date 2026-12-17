<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import RouteLine from '$lib/components/RouteLine.svelte';

  let { data } = $props();
</script>

<svelte:head>
  <title>{data.siteContent.projects.title} · {data.siteContent.brand}</title>
</svelte:head>

<div class="mx-auto max-w-6xl px-4 md:px-6">
  <PageHeader title={data.siteContent.projects.title}>
    {#snippet meta()}
      <span class="tnum font-mono">{data.projects.length} {data.projects.length === 1 ? 'project' : 'projects'}</span>
    {/snippet}
  </PageHeader>

  <div class="relative pt-10 pl-[calc(var(--line-x)*2+0.75rem)] [--line-x:0.75rem] md:pt-14 md:[--line-x:2.25rem]">
    <RouteLine />
    {#if data.projects.length}
      <div class="border-b-2 border-ink">
        {#each data.projects as project (project.id)}
          <ProjectCard {project} />
        {/each}
      </div>
    {:else}
      <p class="border-y-2 border-ink py-10 text-ink-2">No projects published yet.</p>
    {/if}
  </div>
</div>
