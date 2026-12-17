<script lang="ts">
  import { ExternalLink } from '@lucide/svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';
  import { formatDate, hasUrl, lineCode, lineFor } from '$lib/utils/line';

  let { data } = $props();
</script>

<svelte:head>
  <title>{data.siteContent.certificates.title} · {data.siteContent.brand}</title>
</svelte:head>

<div class="mx-auto max-w-6xl px-4 md:px-6">
  <PageHeader title={data.siteContent.certificates.title} stripColor="var(--line-green)" />

  {#if data.certificates.length}
    <ul class="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {#each data.certificates as certificate (certificate.id)}
        {@const line = lineFor(certificate.issuer)}
        <li class="flex flex-col border-2 border-ink bg-panel">
          <span class="h-2" style="background:{line.bg}" aria-hidden="true"></span>
          {#if certificate.image_url}
            <div class="relative aspect-[16/10] overflow-hidden border-b-2 border-ink bg-board">
              <!-- Signage underneath: shows while the image loads, and stays if it fails. -->
              <div class="on-board absolute inset-0 flex flex-col justify-end p-5 text-on-board" aria-hidden="true">
                <span class="font-mono text-6xl font-bold leading-none" style="color:{line.bg}">{lineCode(certificate.issuer)}</span>
              </div>
              <img
                class="relative h-full w-full object-cover text-transparent"
                src={certificate.image_url}
                alt={certificate.title}
                loading="lazy"
                decoding="async"
                onerror={(e) => ((e.currentTarget as HTMLImageElement).style.display = 'none')}
              />
            </div>
          {/if}
          <div class="flex min-w-0 flex-1 flex-col p-5">
            <p class="text-sm font-bold text-ink-2">{certificate.issuer}</p>
            <h2 class="mt-1 text-xl font-extrabold leading-snug">{certificate.title}</h2>
            <div class="mt-auto flex items-center justify-between gap-3 pt-6">
              <span class="tnum font-mono text-xs text-ink-2">{formatDate(certificate.issue_date)}</span>
              {#if hasUrl(certificate.credential_url)}
                <a class="focus-ring inline-flex items-center gap-1.5 text-sm font-bold underline decoration-line-red decoration-2 underline-offset-4" href={certificate.credential_url} target="_blank" rel="noopener">
                  {data.siteContent.certificates.credential_label} <ExternalLink size={14} />
                </a>
              {/if}
            </div>
          </div>
        </li>
      {/each}
    </ul>
  {:else}
    <p class="mt-10 border-y-2 border-ink py-10 text-ink-2">No certificates added yet.</p>
  {/if}
</div>
