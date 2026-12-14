<script setup lang="ts">
import { useLanguage } from '../composables/useLanguage';
const { messages } = useLanguage();
defineProps<{ menuOpen: boolean }>();
defineEmits<{ toggleMenu: [] }>();
</script>

<template>
	<header class="navbar">
		<h1 class="navbar__title">{{ messages.header.name }}</h1>
		<button id="menu-toggle" class="navbar__menu" type="button" :aria-expanded="menuOpen" aria-controls="portfolio-sidebar" @click="$emit('toggleMenu')">
			{{ menuOpen ? messages.header.close : messages.header.menu }}
		</button>
	</header>
</template>

<style scoped lang="scss">
@use "../assets/scss/variables" as *;
@use "../assets/scss/mixins" as *;

.navbar {
	background-color: $color-text;
	width: 100%;
	min-height: var(--header-height);
	padding: 0 var(--page-padding);
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 1.6rem;
	position: fixed;
	top: 0;
	left: 0;
	z-index: 40;

	&__title {
		color: $color-white;
		font-weight: 400;
		font-size: 3.2rem;
	}

	&__menu {
		display: none;
		background: none;
		border: none;
		color: $color-white;
		font: 400 1.6rem "IBM Plex Mono", monospace;
		text-decoration: underline;
		min-height: 4.4rem;
		cursor: pointer;
	}

	@include respond(tab-port) {
		&__title { font-size: 2.2rem; }
		&__menu { display: block; }
	}

	@include respond(phone) {
		&__title { font-size: clamp(1.8rem, 5.6vw, 2.2rem); }
	}
}
</style>
