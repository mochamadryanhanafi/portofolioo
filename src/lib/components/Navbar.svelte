<script lang="ts">
  import { Menu, X } from '@lucide/svelte';
  import { page } from '$app/state';
  import PreferenceControls from '$lib/components/PreferenceControls.svelte';
  import type { SiteContent } from '$lib/types';

  let { siteContent }: { siteContent: SiteContent } = $props();
  let open = $state(false);

  const links = [
    { href: '/', label: 'home' },
    { href: '/about', label: 'about' },
    { href: '/projects', label: 'projects' },
    { href: '/blog', label: 'blog' },
    { href: '/certificates', label: 'certificates' },
    { href: '/contact', label: 'contact' }
  ] as const;

  function isCurrent(href: string) {
    const path = page.url.pathname;
    return href === '/' ? path === '/' : path === href || path.startsWith(href + '/');
  }

  $effect(() => {
    page.url.pathname;
    open = false;
  });
</script>

<header class="on-board sticky top-0 z-40 bg-board text-on-board">
  <div class="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3 md:px-6">
    <a class="focus-ring flex items-center gap-3 py-1 text-lg font-extrabold tracking-tight" href="/">
      <span class="block h-5 w-5 bg-line-red" aria-hidden="true"></span>
      {siteContent.brand}
    </a>

    <nav class="hidden md:block" aria-label="Main">
      <ol class="relative flex items-center">
        <span class="absolute inset-x-3 top-[0.55rem] h-0.5 bg-on-board-2/40" aria-hidden="true"></span>
        {#each links as link}
          {@const current = isCurrent(link.href)}
          <li class="relative">
            <a
              class="focus-ring group flex flex-col items-center gap-1.5 px-3 text-[0.8rem] font-semibold transition-colors {current ? 'text-on-board' : 'text-on-board-2 hover:text-on-board'}"
              href={link.href}
              aria-current={current ? 'page' : undefined}
            >
              <span
                class="relative z-10 block h-3 w-3 rounded-full border-2 transition-colors {current ? 'border-line-yellow bg-line-yellow' : 'border-on-board-2 bg-board group-hover:border-on-board'}"
                aria-hidden="true"
              ></span>
              {siteContent.nav[link.label]}
            </a>
          </li>
        {/each}
      </ol>
    </nav>

    <div class="flex items-center gap-2">
      <PreferenceControls />
      <button
        class="focus-ring inline-flex h-10 w-10 items-center justify-center border border-on-board-2/50 md:hidden"
        type="button"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onclick={() => (open = !open)}
      >
        {#if open}<X size={18} />{:else}<Menu size={18} />{/if}
      </button>
    </div>
  </div>
  <div class="h-1 bg-line-red" aria-hidden="true"></div>

  {#if open}
    <nav id="mobile-nav" class="border-t border-board-2 md:hidden" aria-label="Main">
      <ol class="relative mx-4 py-3">
        <span class="absolute bottom-6 left-[0.6rem] top-6 w-0.5 bg-on-board-2/40" aria-hidden="true"></span>
        {#each links as link}
          {@const current = isCurrent(link.href)}
          <li>
            <a
              class="focus-ring relative flex items-center gap-4 py-2.5 text-base font-semibold {current ? 'text-on-board' : 'text-on-board-2'}"
              href={link.href}
              aria-current={current ? 'page' : undefined}
            >
              <span
                class="relative z-10 ml-0.5 block h-4 w-4 rounded-full border-2 {current ? 'border-line-yellow bg-line-yellow' : 'border-on-board-2 bg-board'}"
                aria-hidden="true"
              ></span>
              {siteContent.nav[link.label]}
            </a>
          </li>
        {/each}
      </ol>
    </nav>
  {/if}
</header>
