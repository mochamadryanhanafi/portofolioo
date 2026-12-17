<script lang="ts">
  import type { Snippet } from 'svelte';

  // A section that sits on the route line. Its node lights when the line reaches it.
  // Must be rendered inside a container that defines --line-x and holds <RouteLine />.
  let {
    id,
    title,
    action,
    children
  }: { id?: string; title: string; action?: Snippet; children: Snippet } = $props();
</script>

<section {id} class="relative pt-16 pb-8 pl-[calc(var(--line-x)*2+0.75rem)] md:pt-24 md:pb-10">
  <div class="relative mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
    <span
      data-station
      class="station-node absolute top-[0.3rem] left-[calc(-1*(var(--line-x)+0.75rem))] z-10 block h-6 w-6 -translate-x-1/2 rounded-full border-[5px] border-ink bg-ground md:top-[0.55rem]"
      aria-hidden="true"
    ></span>
    <h2 class="text-3xl font-extrabold leading-[1.05] tracking-[-0.02em] md:text-[2.75rem]">{title}</h2>
    {@render action?.()}
  </div>
  {@render children()}
</section>

<style>
  .station-node {
    transition:
      background-color 400ms cubic-bezier(0.16, 1, 0.3, 1),
      border-color 400ms cubic-bezier(0.16, 1, 0.3, 1);
  }
  .station-node:global([data-reached]) {
    background-color: var(--line-yellow);
    border-color: var(--board);
  }
</style>
