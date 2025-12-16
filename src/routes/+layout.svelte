<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<div id="nav" class="">
	<nav class="bg-gray-800 p-4 text-white flex justify-between">
		<div class="text-lg font-bold">MyApp</div>
		<div>
			<a href="/" class="px-3 hover:underline">Home</a>
			<a href="/auth" class="px-3 hover:underline">Profile</a>
			<a href="/auth/login" class="px-3 hover:underline">Login</a>
		</div>
	</nav>
</div>


{@render children()}
