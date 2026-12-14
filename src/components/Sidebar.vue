<script setup lang="ts">
import { nextTick, watch } from 'vue';
import { useLanguage } from '../composables/useLanguage';

const { language, messages } = useLanguage();
const props = defineProps<{ open: boolean; mobile: boolean; activeSection: string }>();
defineEmits<{ navigate: [] }>();
const sections = ['about', 'projects', 'experience', 'skills', 'contact'] as const;

watch(() => props.open, async open => {
	if (open && props.mobile) {
		await nextTick();
		document.querySelector<HTMLElement>('#portfolio-sidebar a')?.focus();
	}
});
</script>

<template>
	<aside id="portfolio-sidebar" class="sidebar" :class="{ 'sidebar--open': open }" :inert="mobile && !open">
		<h2 class="sidebar__title">{{ messages.header.monogram }}</h2>
		<nav aria-label="Sections">
			<ul class="sidebar__list">
				<li v-for="section in sections" :key="section">
					<a :href="'#' + section" class="sidebar__link" :class="{ 'sidebar__link--active': activeSection === section }" :aria-current="activeSection === section ? 'location' : undefined" @click="$emit('navigate')">
						{{ messages.navigation[section] }}
					</a>
				</li>
			</ul>
		</nav>
		<div class="sidebar__lang">
			<button v-for="locale in (['en', 'pt'] as const)" :key="locale" type="button" class="sidebar__lang-btn" :class="{ 'sidebar__lang-btn--active': language === locale }" :aria-pressed="language === locale" @click="language = locale">
				{{ messages.language[locale] }}
			</button>
		</div>
	</aside>
</template>

<style scoped lang="scss">
@use "../assets/scss/variables" as *;
@use "../assets/scss/mixins" as *;

.sidebar {
	width: 100%;
	min-height: min(55rem, calc(100dvh - var(--header-height) - 4rem));
	max-height: calc(100dvh - var(--header-height) - 4rem);
	overflow-y: auto;
	background-color: $color-sidebar;
	padding: 3.5rem 3.2rem;
	position: sticky;
	top: calc(var(--header-height) + 3.2rem);
	display: flex;
	flex-direction: column;
	gap: 3.2rem;
	font-family: "IBM Plex Mono", monospace;
	color: $color-white;
	z-index: 30;

	&__title {
		text-decoration: underline;
		font-weight: 700;
		font-size: 3.6rem;
	}

	&__list {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 1.6rem;
	}

	&__link {
		display: block;
		color: $color-white;
		text-decoration: none;
		font-size: 2.4rem;
		overflow-wrap: anywhere;
		&:hover, &--active {
			text-decoration: underline;
			color: $color-accent;
		}
	}

	&__lang {
		margin-top: auto;
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	&__lang-btn {
		color: $color-white;
		background: none;
		border: none;
		font: 400 1.6rem "IBM Plex Mono", monospace;
		cursor: pointer;
		min-height: 4.4rem;
		&:hover, &--active { color: $color-accent; text-decoration: underline; }
		&:first-child { margin-right: .4rem; }
	}

	@include respond(tab-land) {
		padding-inline: 2.4rem;
		&__link { font-size: 2.2rem; }
	}

	@include respond(tab-port) {
		position: fixed;
		top: var(--header-height);
		right: 0;
		width: min(28rem, 85vw);
		height: calc(100dvh - var(--header-height));
		min-height: 0;
		max-height: none;
		transform: translateX(100%);
		visibility: hidden;
		transition: transform .25s ease, visibility .25s;
		&--open {
			transform: translateX(0);
			visibility: visible;
		}
		&__link { min-height: 4.4rem; display: flex; align-items: center; }
	}

	@media (prefers-reduced-motion: reduce) { transition: none; }
}
</style>
