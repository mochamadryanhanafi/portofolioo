<script lang="ts">
  import { ArrowLeft, ExternalLink, GitBranch } from '@lucide/svelte';
  import LineBadge from '$lib/components/LineBadge.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { formatDate, hasUrl, lineFor } from '$lib/utils/line';

  let { data } = $props();
  let project = $derived(data.project);
  let line = $derived(lineFor(project.category));
</script>

<svelte:head>
  <title>{project.title} · {data.siteContent.brand}</title>
  <meta name="description" content={project.short_description} />
</svelte:head>

<div class="mx-auto max-w-6xl px-4 md:px-6">
  <a class="focus-ring mt-6 inline-flex items-center gap-2 text-sm font-bold text-ink-2 hover:text-ink md:mt-8" href="/projects">
    <ArrowLeft size={16} /> {data.siteContent.projects.title}
  </a>
  <PageHeader title={project.title} lead={project.short_description} stripColor={line.bg}>
    {#snippet meta()}
      <LineBadge name={project.category || 'Project'} />
      <span class="tnum font-mono text-xs">{formatDate(project.created_at)}</span>
    {/snippet}
    {#if hasUrl(project.demo_url) || hasUrl(project.github_url)}
      <div class="mt-8 flex flex-wrap gap-3">
        {#if hasUrl(project.demo_url)}
          <a class="focus-ring inline-flex items-center gap-2.5 bg-line-yellow px-5 py-3.5 font-extrabold text-[#111418] hover:bg-on-board" href={project.demo_url} target="_blank" rel="noopener">
            <ExternalLink size={17} /> Live demo
          </a>
        {/if}
        {#if hasUrl(project.github_url)}
          <a class="focus-ring inline-flex items-center gap-2.5 border-2 border-on-board px-5 py-3 font-bold hover:bg-on-board hover:text-board" href={project.github_url} target="_blank" rel="noopener">
            <GitBranch size={17} /> Source code
          </a>
        {/if}
      </div>
    {/if}
  </PageHeader>

  {#if project.cover_image}
    <div class="aspect-[16/9] overflow-hidden bg-board">
      <img class="h-full w-full object-cover" src={project.cover_image} alt={project.title} decoding="async" fetchpriority="high" />
    </div>
  {/if}

  <article class="reading mx-auto mt-12 text-ink md:mt-16">{project.content}</article>

  {#if hasUrl(project.video_url)}
    <div class="mx-auto mt-12 max-w-4xl">
      <iframe class="aspect-video w-full border-2 border-ink bg-board" src={project.video_url} title={`${project.title} video`} loading="lazy" allowfullscreen></iframe>
    </div>
  {/if}

  {#if data.images.length}
    <div class="mt-14 grid gap-x-5 gap-y-8 md:grid-cols-2">
      {#each data.images as image (image.id)}
        <figure>
          <div class="aspect-[16/10] overflow-hidden bg-board">
            <img class="h-full w-full object-cover" src={image.image_url} alt={image.caption} loading="lazy" decoding="async" />
          </div>
          {#if image.caption}
            <figcaption class="mt-3 flex items-start gap-3 text-sm leading-6 text-ink-2">
              <span class="mt-2.5 h-px w-6 shrink-0 bg-ink" aria-hidden="true"></span>
              {image.caption}
            </figcaption>
          {/if}
        </figure>
      {/each}
    </div>
  {/if}
</div>
