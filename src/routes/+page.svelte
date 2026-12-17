<script lang="ts">
  import { ArrowRight, Download, ExternalLink, GitBranch, Link, Mail } from '@lucide/svelte';
  import BlogCard from '$lib/components/BlogCard.svelte';
  import LineBadge from '$lib/components/LineBadge.svelte';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import RouteLine from '$lib/components/RouteLine.svelte';
  import Station from '$lib/components/Station.svelte';
  import { formatDate, hasUrl, lineAt, lineFor } from '$lib/utils/line';

  let { data } = $props();
  let home = $derived(data.siteContent.home);
  let profile = $derived(data.profile);
</script>

<svelte:head>
  <title>{home.title} · {data.siteContent.brand}</title>
  <meta name="description" content={home.headline} />
</svelte:head>

<div class="mx-auto max-w-6xl px-4 md:px-6">
  <!-- Platform board -->
  <section class="on-board relative mt-6 bg-board text-on-board md:mt-10" aria-labelledby="hero-name">
    <div class="strip h-2 origin-left bg-line-red" aria-hidden="true"></div>

    <div class="grid {home.hero_image ? 'md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]' : ''}">
      <div class="px-6 pt-10 pb-10 md:px-12 md:pt-16 md:pb-14">
        <h1 id="hero-name" class="text-[clamp(2.75rem,8vw,6rem)] font-black leading-[0.92] tracking-[-0.035em]">
          {home.title}
        </h1>
        {#if home.eyebrow}
          <p class="mt-5 text-xl font-bold md:text-2xl">
            <LineBadge name={home.eyebrow} line={{ bg: 'var(--line-red)', fg: '#ffffff' }} size="lg" />
          </p>
        {/if}
        <p class="mt-6 max-w-[40ch] text-lg leading-8 text-on-board-2 md:text-xl md:leading-9">{home.headline}</p>
        <div class="mt-10 flex flex-wrap gap-3">
          <a
            id="hero-primary"
            class="focus-ring inline-flex items-center gap-2.5 bg-line-yellow px-6 py-4 text-base font-extrabold text-[#111418] transition-colors hover:bg-on-board"
            href="/projects"
          >
            {home.primary_button} <ArrowRight size={19} strokeWidth={2.5} />
          </a>
          {#if home.cv_url}
            <a class="focus-ring inline-flex items-center gap-2.5 border-2 border-on-board px-5 py-3.5 text-base font-bold transition-colors hover:bg-on-board hover:text-board" href={home.cv_url}>
              <Download size={18} /> CV
            </a>
          {/if}
          <a class="focus-ring inline-flex items-center gap-2.5 border-2 border-on-board-2/60 px-5 py-3.5 text-base font-bold text-on-board-2 transition-colors hover:border-on-board hover:text-on-board" href="/contact">
            <Mail size={18} /> {home.contact_button}
          </a>
          {#if hasUrl(profile.github_url)}
            <a class="focus-ring inline-flex h-[3.25rem] w-[3.25rem] items-center justify-center border-2 border-on-board-2/40 text-on-board-2 transition-colors hover:border-on-board hover:text-on-board" href={profile.github_url} target="_blank" rel="noopener" aria-label="GitHub">
              <GitBranch size={17} />
            </a>
          {/if}
          {#if hasUrl(profile.linkedin_url)}
            <a class="focus-ring inline-flex h-[3.25rem] w-[3.25rem] items-center justify-center border-2 border-on-board-2/40 text-on-board-2 transition-colors hover:border-on-board hover:text-on-board" href={profile.linkedin_url} target="_blank" rel="noopener" aria-label="LinkedIn">
              <Link size={17} />
            </a>
          {/if}
        </div>
      </div>
      {#if home.hero_image}
        <div class="relative h-80 border-t border-board-2 bg-board-2 md:h-auto md:border-t-0 md:border-l">
          <img class="absolute inset-0 h-full w-full object-cover object-right-bottom pt-6" src={home.hero_image} alt={home.hero_image_alt} decoding="async" fetchpriority="high" />
        </div>
      {/if}
    </div>
  </section>

  <!-- Interchange strip: stack + short bio -->
  <section class="grid gap-6 border-x-2 border-b-2 border-ink bg-panel px-6 py-7 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12 md:px-12" aria-labelledby="stack-title">
    <div>
      <h2 id="stack-title" class="text-lg font-extrabold">{home.skills_title}</h2>
      <p class="mt-2 max-w-[52ch] text-base leading-7 text-ink-2">{home.skills_body}</p>
    </div>
    <ul class="flex flex-wrap content-start gap-x-5 gap-y-3 text-sm" aria-label={home.skills_label}>
      {#each data.skills as skill, i}
        <li><LineBadge name={skill} line={lineAt(i)} /></li>
      {/each}
    </ul>
  </section>

  <!-- The line -->
  <div class="relative [--line-x:0.75rem] md:[--line-x:2.25rem]">
    <RouteLine />

    <Station id="projects" title={home.projects_title}>
      {#snippet action()}
        <a class="focus-ring inline-flex items-center gap-2 border-b-2 border-line-red pb-0.5 text-sm font-bold hover:text-line-red" href="/projects">
          {home.all_projects_label} <ArrowRight size={15} />
        </a>
      {/snippet}
      {#if data.featuredProjects.length}
        <div class="border-b-2 border-ink">
          {#each data.featuredProjects as project (project.id)}
            <ProjectCard {project} />
          {/each}
        </div>
      {:else}
        <p class="border-t-2 border-ink py-8 text-ink-2">No featured projects yet. <a class="font-bold text-ink underline decoration-line-red underline-offset-4" href="/projects">See all projects</a>.</p>
      {/if}
    </Station>

    {#if data.galleryImages.length}
      <Station id="gallery" title={home.gallery_title}>
        <p class="-mt-4 mb-8 max-w-[60ch] text-base leading-7 text-ink-2">{home.gallery_body}</p>
        {#if data.galleryImages.length === 1}
          {@const image = data.galleryImages[0]}
          <figure class="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-end md:gap-8">
            <div class="aspect-[4/3] overflow-hidden bg-board">
              {#if image.image_url}
                <img class="h-full w-full object-cover" src={image.image_url} alt={image.title} loading="lazy" decoding="async" />
              {/if}
            </div>
            <figcaption class="border-t-2 border-ink pt-4 text-base leading-7">
              <span class="block text-xl font-extrabold text-ink">{image.title}</span>
              {#if image.caption}<span class="mt-1 block text-ink-2">{image.caption}</span>{/if}
            </figcaption>
          </figure>
        {:else}
          <div class="grid gap-x-5 gap-y-8 {data.galleryImages.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}">
            {#each data.galleryImages as image, index (image.id)}
              <figure class={index === 0 && data.galleryImages.length >= 3 ? 'md:col-span-2 md:row-span-2' : ''}>
                <div class="overflow-hidden bg-board {index === 0 && data.galleryImages.length >= 3 ? 'aspect-[4/3] md:aspect-auto md:h-[calc(100%-4.5rem)]' : 'aspect-[4/3]'}">
                  {#if image.image_url}
                    <img class="h-full w-full object-cover" src={image.image_url} alt={image.title} loading="lazy" decoding="async" />
                  {/if}
                </div>
                <figcaption class="mt-3 text-sm leading-6">
                  <span class="font-bold text-ink">{image.title}</span>
                  {#if image.caption}<span class="block text-ink-2">{image.caption}</span>{/if}
                </figcaption>
              </figure>
            {/each}
          </div>
        {/if}
      </Station>
    {/if}

    {#if data.posts.length}
    <Station id="writeups" title={home.writeups_title}>
      {#snippet action()}
        <a class="focus-ring inline-flex items-center gap-2 border-b-2 border-line-red pb-0.5 text-sm font-bold hover:text-line-red" href="/blog">
          {home.all_posts_label} <ArrowRight size={15} />
        </a>
      {/snippet}
      <div class="on-board bg-board">
        <div class="hidden grid-cols-[8.5rem_1fr_auto_auto] gap-x-8 px-7 py-3 font-mono text-xs font-medium text-on-board-2 md:grid">
          <span>Date</span><span>Write-up</span><span>Line</span><span class="w-12"></span>
        </div>
        <ol>
          {#each data.posts as post (post.id)}
            <BlogCard {post} />
          {/each}
        </ol>
      </div>
    </Station>
    {/if}

    {#if data.certificates.length}
      <Station id="certificates" title={data.siteContent.certificates.title}>
        {#snippet action()}
          <a class="focus-ring inline-flex items-center gap-2 border-b-2 border-line-red pb-0.5 text-sm font-bold hover:text-line-red" href="/certificates">
            {data.siteContent.nav.certificates} <ArrowRight size={15} />
          </a>
        {/snippet}
        <ul class="grid gap-4 md:grid-cols-3">
          {#each data.certificates as certificate (certificate.id)}
            {@const line = lineFor(certificate.issuer)}
            <li class="flex flex-col border-2 border-ink bg-panel">
              <span class="h-2" style="background:{line.bg}" aria-hidden="true"></span>
              <div class="flex min-w-0 flex-1 flex-col p-5">
                <p class="text-sm font-bold text-ink-2">{certificate.issuer}</p>
                <h3 class="mt-1 text-lg font-extrabold leading-snug">{certificate.title}</h3>
                <div class="mt-auto flex items-center justify-between gap-3 pt-5">
                  <span class="tnum font-mono text-xs text-ink-2">{formatDate(certificate.issue_date)}</span>
                  {#if hasUrl(certificate.credential_url)}
                    <a class="focus-ring inline-flex items-center gap-1.5 text-sm font-bold underline decoration-line-red decoration-2 underline-offset-4" href={certificate.credential_url} target="_blank" rel="noopener">
                      {data.siteContent.certificates.credential_label} <ExternalLink size={14} />
                    </a>
                  {/if}
                </div>
              </div>
            </li>
          {/each}
        </ul>
      </Station>
    {/if}

    <!-- Terminus -->
    <section class="relative pt-16 pl-[calc(var(--line-x)*2+0.75rem)] md:pt-24" aria-labelledby="terminus-title">
      <span
        data-station
        class="terminus-node absolute top-[calc(4rem+2.4rem)] left-[var(--line-x)] z-10 block h-4 w-6 -translate-x-1/2 bg-ink md:w-12 md:top-[calc(6rem+3rem)]"
        aria-hidden="true"
      ></span>
      <div class="on-board bg-board px-6 py-10 text-on-board md:px-12 md:py-14">
        <h2 id="terminus-title" class="max-w-[22ch] text-3xl font-black leading-[1.02] tracking-[-0.025em] md:text-5xl">
          {data.siteContent.contact.title}
        </h2>
        <div class="mt-8 flex flex-wrap gap-3">
          <a class="focus-ring inline-flex items-center gap-2.5 bg-line-yellow px-6 py-4 font-extrabold text-[#111418] transition-colors hover:bg-on-board" href="/contact">
            <Mail size={18} /> {home.contact_button}
          </a>
          {#if home.cv_url}
            <a class="focus-ring inline-flex items-center gap-2.5 border-2 border-on-board px-5 py-3.5 font-bold transition-colors hover:bg-on-board hover:text-board" href={home.cv_url}>
              <Download size={18} /> CV
            </a>
          {/if}
        </div>
      </div>
    </section>
  </div>
</div>

<style>
  .strip {
    animation: strip-in 400ms cubic-bezier(0.16, 1, 0.3, 1) 120ms both;
  }
  @keyframes strip-in {
    from {
      transform: scaleX(0.04);
    }
    to {
      transform: scaleX(1);
    }
  }
  .terminus-node {
    transition: background-color 400ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  .terminus-node:global([data-reached]) {
    background-color: var(--line-red);
  }
</style>
