<script lang="ts">
  import { ArrowLeft } from '@lucide/svelte';
  import LineBadge from '$lib/components/LineBadge.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { formatDate, lineFor } from '$lib/utils/line';

  let { data } = $props();
  let post = $derived(data.post);
</script>

<svelte:head>
  <title>{post.title} · {data.siteContent.brand}</title>
</svelte:head>

<div class="mx-auto max-w-6xl px-4 md:px-6">
  <a class="focus-ring mt-6 inline-flex items-center gap-2 text-sm font-bold text-ink-2 hover:text-ink md:mt-8" href="/blog">
    <ArrowLeft size={16} /> {data.siteContent.blog.title}
  </a>
  <PageHeader title={post.title} stripColor={lineFor(post.category).bg}>
    {#snippet meta()}
      {#if post.category}<LineBadge name={post.category} />{/if}
      <span class="tnum font-mono text-xs">{formatDate(post.created_at)}</span>
    {/snippet}
  </PageHeader>

  {#if post.cover_image}
    <div class="aspect-[21/9] overflow-hidden bg-board">
      <img class="h-full w-full object-cover" src={post.cover_image} alt="" decoding="async" fetchpriority="high" />
    </div>
  {/if}

  <article class="reading mx-auto mt-12 text-ink md:mt-16">{post.content}</article>
</div>
