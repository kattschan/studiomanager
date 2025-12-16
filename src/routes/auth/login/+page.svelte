<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>
<div class="w-screen h-screen flex flex-col items-center justify-center">
	<div class="max-w-sm">
	<form class="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4" method="post" action="?/login" use:enhance>
		<h1 class="text-4xl pb-4 font-bold">Sign on</h1>
		<div class="mb-4">
			<label class="block text-gray-700 text-sm font-bold mb-2" for="username">
				Username
			</label>
			<input class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username" type="text" placeholder="Username" name="username">
		</div>
		<div class="mb-6">
			<label class="block text-gray-700 text-sm font-bold mb-2" for="password">
				Password
			</label>
			<input class="shadow appearance-none border {form?.message ? 'border-red-500' : ''} rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="******************" name="password">
			<p class="text-red-500 text-xs italic">{form?.message ?? ''}</p>
		</div>
		<div class="flex items-center justify-between">
			<button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="submit">
				Sign In
			</button>
		</div>
	</form>
</div>
</div>