<script lang="ts">
  import { lineCode, lineFor, type Line } from '$lib/utils/line';

  let {
    name,
    line,
    size = 'md',
    showLabel = true
  }: { name: string; line?: Line; size?: 'sm' | 'md' | 'lg'; showLabel?: boolean } = $props();

  let l = $derived(line ?? lineFor(name));
  let box = $derived(size === 'lg' ? 'h-10 min-w-10 text-base' : size === 'sm' ? 'h-6 min-w-6 text-[0.7rem]' : 'h-8 min-w-8 text-xs');
</script>

<span class="inline-flex items-center gap-2 align-middle">
  <span
    class="inline-flex items-center justify-center px-1.5 font-mono font-bold leading-none {box}"
    style="background:{l.bg};color:{l.fg}"
    aria-hidden="true"
  >{lineCode(name)}</span>
  <span class={showLabel ? 'font-semibold leading-tight' : 'sr-only'}>{name}</span>
</span>
