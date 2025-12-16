<script lang="ts">
	let showDate: string;
	let date: Date = new Date();
	showDate = date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate();


</script>
<p>Chosen show: {showDate}</p>
<div class="row">
	<input type="date" bind:value={showDate}>
	<button>Load</button>
</div>