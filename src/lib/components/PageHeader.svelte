<script lang="ts">
  import type { Snippet } from 'svelte';

  // Station name board for inner pages.
  let {
    title,
    lead,
    meta,
    children,
    stripColor = 'var(--line-red)'
  }: { title: string; lead?: string; meta?: Snippet; children?: Snippet; stripColor?: string } = $props();
</script>

<header class="on-board mt-6 bg-board text-on-board md:mt-10">
  <div class="h-2" style="background:{stripColor}" aria-hidden="true"></div>
  <div class="px-6 py-10 md:px-12 md:py-14">
    <h1 class="max-w-[22ch] text-4xl font-black leading-[0.98] tracking-[-0.03em] md:text-6xl">{title}</h1>
    {#if meta}
      <div class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-on-board-2">{@render meta()}</div>
    {/if}
    {#if lead}
      <p class="mt-5 max-w-[56ch] text-lg leading-8 text-on-board-2">{lead}</p>
    {/if}
    {@render children?.()}
  </div>
</header>
