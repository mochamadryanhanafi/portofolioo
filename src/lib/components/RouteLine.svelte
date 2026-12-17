<script lang="ts">
  import { onMount } from 'svelte';

  // One SVG path down the page's line gutter. Scroll fills it in line red,
  // a train marker rides the fill, and every [data-station] node it passes lights up.
  let { color = 'var(--line-red)' }: { color?: string } = $props();

  let track: HTMLDivElement;
  let height = $state(0);
  let progress = $state(0);

  onMount(() => {
    const container = track.parentElement as HTMLElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const measure = () => {
      height = container.offsetHeight;
      update();
    };

    const update = () => {
      frame = 0;
      const rect = container.getBoundingClientRect();
      const anchor = window.innerHeight * 0.55;
      const p = reduce.matches ? 1 : Math.min(1, Math.max(0, (anchor - rect.top) / rect.height));
      progress = p;
      const y = p * rect.height;
      container.querySelectorAll<HTMLElement>('[data-station]').forEach((node) => {
        const nodeY = node.getBoundingClientRect().top - rect.top + node.offsetHeight / 2;
        node.toggleAttribute('data-reached', nodeY <= y + 2);
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(container);
    window.addEventListener('scroll', onScroll, { passive: true });
    reduce.addEventListener('change', update);
    measure();

    return () => {
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      reduce.removeEventListener('change', update);
      if (frame) cancelAnimationFrame(frame);
    };
  });
</script>

<div bind:this={track} class="pointer-events-none absolute inset-y-0 left-[var(--line-x)] w-0" aria-hidden="true">
  {#if height}
    <svg class="absolute left-[-6px] top-0 overflow-visible" width="12" {height} viewBox="0 0 12 {height}">
      <path d="M6 0 V{height}" stroke="var(--rule)" stroke-width="6" fill="none" />
      <path
        d="M6 0 V{height}"
        stroke={color}
        stroke-width="6"
        fill="none"
        pathLength="1"
        stroke-dasharray="1"
        stroke-dashoffset={1 - progress}
      />
      <g transform="translate(6 {Math.max(10, progress * height)})">
        <rect x="-9" y="-14" width="18" height="28" rx="3" fill="var(--board)" />
        <rect x="-5" y="-9" width="10" height="7" rx="1" fill="var(--line-yellow)" />
        <rect x="-5" y="3" width="10" height="3" rx="1" fill={color} />
      </g>
    </svg>
  {/if}
</div>
