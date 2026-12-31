<script lang="ts">
	const sourceUrl = 'https://github.com/samumartinf/catabox';
	const caseUrl = '/portfolio/catabox';

	const parts = ['ESP32', 'PN532 NFC', 'MAX98357A DAC', '3D-printed enclosure'];
</script>

<section id="catabox" class="section" aria-labelledby="catabox-title">
	<div class="shell">
		<div class="grid gap-8 lg:grid-cols-12 lg:gap-12">
			<div class="lg:col-span-5">
				<p class="eyebrow">04 — CataBox</p>
				<h2 id="catabox-title" class="display display-lg mt-5">CataBox: an NFC story player.</h2>
				<ul class="mt-6 flex flex-wrap gap-x-3 gap-y-1">
					{#each parts as part}
						<li class="tag">{part}</li>
					{/each}
				</ul>
			</div>

			<div class="lg:col-span-6 lg:col-start-7">
				<p class="lede">
					CataBox is a DIY story player: an ESP32 inside a 3D-printed enclosure, with an NFC reader
					and a small speaker. I built it for my niece.
				</p>
				<p class="mt-5 text-muted-foreground">
					Each figurine carries an NFC tag. Put one on the box and its story plays; lift it and the
					story pauses; put it back and it carries on. There is no Wi-Fi and no app — the stories are
					MP3 files on an SD card, and two buttons handle pause and restart.
				</p>
				<p class="mt-4 text-muted-foreground">
					The firmware is written and host-tested; hardware bring-up is the next step. For now it is
					a project in progress rather than a finished object.
				</p>
				<div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
					<a class="text-link text-sm" href={sourceUrl} target="_blank" rel="noopener noreferrer"
						>Source <span aria-hidden="true">↗</span></a
					>
					<a class="text-link text-sm" href={caseUrl}>Case notes <span aria-hidden="true">→</span></a
					>
				</div>
			</div>
		</div>
	</div>
</section>
