<script lang="ts">
  import type { SiteContent } from '$lib/types';

  let { siteContent }: { siteContent: SiteContent } = $props();
  const year = new Date().getFullYear();
</script>

<footer class="on-board mt-24 bg-board text-on-board">
  <div class="flex h-1.5" aria-hidden="true">
    <span class="flex-1 bg-line-red"></span>
    <span class="flex-1 bg-line-blue"></span>
    <span class="flex-1 bg-line-green"></span>
    <span class="flex-1 bg-line-yellow"></span>
    <span class="flex-1 bg-line-purple"></span>
  </div>
  <div class="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-[1fr_auto] md:items-end md:px-6">
    <div>
      <p class="flex items-center gap-3 text-2xl font-extrabold tracking-tight">
        <span class="block h-5 w-5 bg-line-red" aria-hidden="true"></span>
        {siteContent.brand}
      </p>
      <p class="mt-3 max-w-md text-sm leading-6 text-on-board-2">{siteContent.footer.text}</p>
    </div>
    <nav aria-label="Footer">
      <ul class="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
        <li><a class="focus-ring text-on-board-2 hover:text-on-board" href="/projects">{siteContent.footer.projects_label}</a></li>
        <li><a class="focus-ring text-on-board-2 hover:text-on-board" href="/blog">{siteContent.footer.writeups_label}</a></li>
        <li><a class="focus-ring text-on-board-2 hover:text-on-board" href="/contact">{siteContent.footer.contact_label}</a></li>
      </ul>
    </nav>
  </div>
  <div class="border-t border-board-2">
    <p class="tnum mx-auto max-w-6xl px-4 py-4 font-mono text-xs text-on-board-2 md:px-6">© {year} {siteContent.brand}</p>
  </div>
</footer>
