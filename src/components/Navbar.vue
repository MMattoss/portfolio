<template>
	<header class="navbar">
		<h1 class="navbar__title">Mateus Mattos</h1>
	</header>
</template>

<style scoped lang="scss">
@use "../assets/scss/variables.scss" as *;

.navbar {
	background-color: $color-text;
	width: 100vw;
	height: 7em;
	max-height: 7rem;
	padding: 0 8rem;
	display: flex;
	align-items: center;
	position: fixed;
	top: 0;
	left: 0;

	&__title {
		color: $color-white;
		font-weight: 400;
		font-size: 3.2rem;
	}
}
</style>