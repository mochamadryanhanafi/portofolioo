<script lang="ts">
  import { ArrowRight } from '@lucide/svelte';
  import LineBadge from '$lib/components/LineBadge.svelte';
  import { formatDate } from '$lib/utils/line';
  import type { Post } from '$lib/types';

  // One row of the departure board. Render inside <ol> on a .on-board surface.
  let { post }: { post: Post } = $props();
</script>

<li class="group relative grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 border-t border-board-2 px-5 py-5 md:grid-cols-[8.5rem_1fr_auto_auto] md:items-center md:gap-x-8 md:px-7">
  <span class="tnum font-mono text-sm font-bold text-line-yellow md:text-base">{formatDate(post.created_at)}</span>
  <h3 class="col-span-2 row-start-2 text-lg font-bold leading-snug text-on-board md:col-span-1 md:row-start-auto md:text-xl">
    <a class="focus-ring after:absolute after:inset-0 group-hover:underline group-hover:decoration-line-yellow group-hover:decoration-2 group-hover:underline-offset-4" href={`/blog/${post.slug}`}>
      {post.title}
    </a>
  </h3>
  {#if post.category}
    <span class="col-start-2 row-start-1 justify-self-end text-sm text-on-board-2 md:col-start-auto md:row-start-auto md:justify-self-auto">
      <LineBadge name={post.category} size="sm" />
    </span>
  {/if}
  <span class="hidden items-center gap-1.5 text-sm font-bold text-on-board-2 transition-colors group-hover:text-line-yellow md:inline-flex" aria-hidden="true">
    Read <ArrowRight size={16} />
  </span>
</li>
