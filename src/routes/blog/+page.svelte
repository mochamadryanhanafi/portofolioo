<script lang="ts">
  import BlogCard from '$lib/components/BlogCard.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  let { data } = $props();
</script>

<svelte:head>
  <title>{data.siteContent.blog.title} · {data.siteContent.brand}</title>
</svelte:head>

<div class="mx-auto max-w-6xl px-4 md:px-6">
  <PageHeader title={data.siteContent.blog.title} stripColor="var(--line-blue)" />

  <div class="on-board mt-1 bg-board">
    <div class="hidden grid-cols-[8.5rem_1fr_auto_auto] gap-x-8 px-7 py-3 font-mono text-xs font-medium text-on-board-2 md:grid">
      <span>Date</span><span>Write-up</span><span>Line</span><span class="w-12"></span>
    </div>
    {#if data.posts.length}
      <ol>
        {#each data.posts as post (post.id)}
          <BlogCard {post} />
        {/each}
      </ol>
    {:else}
      <p class="border-t border-board-2 px-7 py-8 font-mono text-sm text-on-board-2">No write-ups published yet.</p>
    {/if}
  </div>
</div>
