<script lang="ts">
  import { ArrowRight } from '@lucide/svelte';
  import LineBadge from '$lib/components/LineBadge.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { skills } from '$lib/data';
  import { lineAt } from '$lib/utils/line';

  let { data } = $props();
</script>

<svelte:head>
  <title>{data.siteContent.about.title} · {data.siteContent.brand}</title>
</svelte:head>

<div class="mx-auto max-w-6xl px-4 md:px-6">
  <PageHeader title={data.siteContent.about.title} stripColor="var(--line-purple)" />

  <div class="grid gap-10 py-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] md:gap-16 md:py-16">
    <div class="space-y-6 text-lg leading-8">
      <p class="max-w-[62ch]">{data.siteContent.about.body}</p>
      <p class="max-w-[62ch] text-ink-2">{data.siteContent.about.secondary_body}</p>
      <div class="flex flex-wrap gap-3 pt-4">
        <a class="focus-ring inline-flex items-center gap-2 bg-ink px-5 py-3 font-bold text-ground hover:bg-line-red hover:text-white" href="/projects">
          {data.siteContent.home.primary_button} <ArrowRight size={17} />
        </a>
        <a class="focus-ring inline-flex items-center gap-2 border-2 border-ink px-5 py-2.5 font-bold hover:bg-ink hover:text-ground" href="/contact">
          {data.siteContent.home.contact_button}
        </a>
      </div>
    </div>
    <aside class="border-t-2 border-ink pt-5" aria-labelledby="about-stack">
      <h2 id="about-stack" class="text-lg font-extrabold">{data.siteContent.home.skills_title}</h2>
      <ul class="mt-5 grid gap-3 text-sm">
        {#each skills as skill, i}
          <li class="flex items-center border-b border-rule pb-3"><LineBadge name={skill} line={lineAt(i)} /></li>
        {/each}
      </ul>
    </aside>
  </div>
</div>
