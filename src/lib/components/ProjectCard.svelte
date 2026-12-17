<script lang="ts">
  import { ArrowRight, ExternalLink, GitBranch } from '@lucide/svelte';
  import LineBadge from '$lib/components/LineBadge.svelte';
  import { formatDate, hasUrl, lineCode, lineFor } from '$lib/utils/line';
  import type { Project } from '$lib/types';

  // A project as a stop on the line: small node on the route, text on the left,
  // the cover as a platform view with labelled callouts on the right.
  let { project, onLine = true }: { project: Project; onLine?: boolean } = $props();
  let line = $derived(lineFor(project.category));
</script>

<article class="group relative grid gap-6 border-t-2 border-ink py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-10">
  {#if onLine}
    <span
      data-station
      class="stop-node absolute top-[2.6rem] left-[calc(-1*(var(--line-x)+0.75rem))] z-10 block h-4 w-4 -translate-x-1/2 rounded-full border-4 border-ink bg-ground"
      aria-hidden="true"
    ></span>
  {/if}

  <div class="flex flex-col">
    <div class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
      <LineBadge name={project.category || 'Project'} />
      <span class="tnum font-mono text-xs text-ink-2">{formatDate(project.created_at)}</span>
    </div>
    <h3 class="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.015em] md:text-[2rem]">
      <a class="focus-ring decoration-line-red decoration-[3px] underline-offset-[6px] hover:underline" href={`/projects/${project.slug}`}>
        {project.title}
      </a>
    </h3>
    <p class="mt-3 max-w-[56ch] text-base leading-7 text-ink-2">{project.short_description}</p>
    <div class="mt-6 flex flex-wrap items-center gap-2 md:mt-auto md:pt-6">
      <a
        class="focus-ring inline-flex items-center gap-2 bg-ink px-4 py-2.5 text-sm font-bold text-ground transition-colors hover:bg-line-red hover:text-white"
        href={`/projects/${project.slug}`}
      >
        View project <ArrowRight size={16} />
      </a>
      {#if hasUrl(project.github_url)}
        <a class="focus-ring inline-flex items-center gap-2 border-2 border-ink px-3.5 py-2 text-sm font-bold hover:bg-ink hover:text-ground" href={project.github_url} rel="noopener" target="_blank">
          <GitBranch size={15} /> Code
        </a>
      {/if}
      {#if hasUrl(project.demo_url)}
        <a class="focus-ring inline-flex items-center gap-2 border-2 border-ink px-3.5 py-2 text-sm font-bold hover:bg-ink hover:text-ground" href={project.demo_url} rel="noopener" target="_blank">
          <ExternalLink size={15} /> Demo
        </a>
      {/if}
    </div>
  </div>

  <a class="focus-ring relative block" href={`/projects/${project.slug}`} tabindex="-1" aria-hidden="true">
    <div class="relative aspect-[16/10] overflow-hidden bg-board">
      {#if project.cover_image}
        <img
          class="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          src={project.cover_image}
          alt=""
          loading="lazy"
          decoding="async"
        />
      {:else}
        <div class="flex h-full items-center justify-center">
          <span class="font-mono text-7xl font-bold" style="color:{line.bg}">{lineCode(project.category)}</span>
        </div>
      {/if}
      <span class="absolute inset-x-0 top-0 h-1.5" style="background:{line.bg}"></span>
    </div>
    <!-- callout labels -->
    {#if project.featured}
      <span class="absolute -top-3 right-4 flex items-center gap-2">
        <span class="bg-line-yellow px-2 py-1 font-mono text-[0.7rem] font-bold uppercase text-[#111418]">Featured</span>
      </span>
    {/if}
    <span class="absolute -bottom-3 left-4 flex items-center">
      <span class="h-px w-6 bg-ink"></span>
      <span class="bg-ink px-2 py-1 font-mono text-[0.7rem] font-bold text-ground">{project.category || 'Project'}</span>
    </span>
  </a>
</article>

<style>
  .stop-node {
    transition: background-color 400ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  .stop-node:global([data-reached]) {
    background-color: var(--line-yellow);
  }
</style>
