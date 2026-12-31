<script lang="ts">
	const currentYear = new Date().getFullYear();
	const cvHref = '/assets/Samuel-Martin-CV.pdf';
</script>

<footer class="border-t border-border">
	<div
		class="shell flex flex-col justify-between gap-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center"
	>
		<p>© {currentYear} Samuel Martin Frias · London</p>
		<ul class="flex flex-wrap items-center gap-x-5 gap-y-2">
			<li><a class="nav-link" href="/writing">Writing</a></li>
			<li><a class="nav-link" href="/food">Food</a></li>
			<li>
				<a
					class="nav-link"
					href="https://github.com/samumartinf"
					target="_blank"
					rel="noopener noreferrer">GitHub</a
				>
			</li>
			<li>
				<a
					class="nav-link"
					href="https://www.linkedin.com/in/samuelmartinfrias/"
					target="_blank"
					rel="noopener noreferrer">LinkedIn</a
				>
			</li>
			<li><a class="nav-link" href={cvHref} target="_blank" rel="noopener">CV</a></li>
		</ul>
	</div>
</footer>
