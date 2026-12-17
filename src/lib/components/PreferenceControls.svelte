<script lang="ts">
  import { Moon, Sun } from '@lucide/svelte';
  import { theme } from '$lib/stores/preferences';
</script>

<div class="flex border border-on-board-2/50" role="group" aria-label="Theme">
  <button
    class="focus-ring inline-flex h-10 w-10 items-center justify-center transition-colors {$theme === 'light' ? 'bg-on-board text-board' : 'text-on-board-2 hover:text-on-board'}"
    type="button"
    aria-label="Light theme"
    aria-pressed={$theme === 'light'}
    title="Light theme"
    onclick={() => theme.set('light')}
  >
    <Sun size={16} />
  </button>
  <button
    class="focus-ring inline-flex h-10 w-10 items-center justify-center transition-colors {$theme === 'dark' ? 'bg-on-board text-board' : 'text-on-board-2 hover:text-on-board'}"
    type="button"
    aria-label="Dark theme"
    aria-pressed={$theme === 'dark'}
    title="Dark theme"
    onclick={() => theme.set('dark')}
  >
    <Moon size={16} />
  </button>
</div>
