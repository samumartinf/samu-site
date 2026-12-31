<script lang="ts">
	const cvHref = '/assets/Samuel-Martin-CV.pdf';
</script>

<section id="contact" class="section" aria-labelledby="contact-title">
	<div class="shell">
		<div class="grid gap-8 lg:grid-cols-12 lg:gap-12">
			<div class="lg:col-span-5">
				<p class="eyebrow">08 — Contact</p>
				<h2 id="contact-title" class="display display-lg mt-5">Get in touch.</h2>
			</div>

			<div class="lg:col-span-6 lg:col-start-7">
				<p class="lede">The quickest way to reach me is GitHub or LinkedIn.</p>
				<p class="mt-5 max-w-xl text-muted-foreground">
					I'm glad to talk about trading systems, offline-first software, open source, or a problem
					you think I'd enjoy. The CV is there if you need the formal version, though the work above
					is a better introduction.
				</p>

				<div class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
					<a
						class="btn btn-solid"
						href="https://github.com/samumartinf"
						target="_blank"
						rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a
					>
					<a
						class="btn btn-quiet"
						href="https://www.linkedin.com/in/samuelmartinfrias/"
						target="_blank"
						rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a
					>
					<a class="text-link text-sm" href={cvHref} target="_blank" rel="noopener">CV (PDF)</a>
				</div>
			</div>
		</div>
	</div>
</section>
