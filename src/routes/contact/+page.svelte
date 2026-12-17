<script lang="ts">
  import { Send } from '@lucide/svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';

  let { data, form } = $props();
  let c = $derived(data.siteContent.contact);
  const field =
    'focus-ring w-full border-2 border-ink bg-ground px-4 py-3 text-base text-ink placeholder:text-ink-2 transition-colors focus:bg-panel';
</script>

<svelte:head>
  <title>{c.title} · {data.siteContent.brand}</title>
</svelte:head>

<div class="mx-auto max-w-6xl px-4 md:px-6">
  <PageHeader title={c.title} lead={c.body} stripColor="var(--line-yellow)" />

  <form method="POST" class="mt-10 grid max-w-3xl gap-6 border-2 border-ink bg-panel p-6 md:p-10">
    {#if form?.success}
      <p class="flex items-center gap-3 bg-line-green px-4 py-3 font-bold text-white" role="status">{c.success_message}</p>
    {/if}
    {#if form?.error}
      <p class="flex items-center gap-3 bg-line-red px-4 py-3 font-bold text-white" role="alert">{form.error}</p>
    {/if}
    <div class="grid gap-6 md:grid-cols-2">
      <label class="grid gap-2 text-sm font-bold">
        {c.name_label}
        <input class={field} name="name" autocomplete="name" required />
      </label>
      <label class="grid gap-2 text-sm font-bold">
        {c.email_label}
        <input class={field} type="email" name="email" autocomplete="email" required />
      </label>
    </div>
    <label class="grid gap-2 text-sm font-bold">
      {c.message_label}
      <textarea class="{field} min-h-44 leading-7" name="message" required></textarea>
    </label>
    <button class="focus-ring inline-flex w-fit items-center gap-2.5 bg-line-yellow px-6 py-4 font-extrabold text-[#111418] transition-colors hover:bg-ink hover:text-ground">
      <Send size={17} /> {c.send_label}
    </button>
  </form>
</div>
