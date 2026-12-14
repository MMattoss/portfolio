<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import Navbar from './components/Navbar.vue';
import About from './components/sections/About.vue';
import Contact from './components/sections/Contact.vue';
import Experience from './components/sections/Experience.vue';
import Projects from './components/sections/Projects.vue';
import Skills from './components/sections/Skills.vue';
import Sidebar from './components/Sidebar.vue';
import { useLanguage } from './composables/useLanguage';

const isMenuOpen = ref(false);
const isMobile = ref(false);
const { language } = useLanguage();
const activeSection = ref('about');
let mediaQuery: MediaQueryList;
let observer: IntersectionObserver | undefined;
const visible = new Set<string>();
const sectionIds = ['about', 'projects', 'experience', 'skills', 'contact'];

function syncViewport() {
	isMobile.value = mediaQuery.matches;
	if (!isMobile.value) isMenuOpen.value = false;
}

function closeMenu(restoreFocus = false) {
	if (!isMenuOpen.value) return;
	isMenuOpen.value = false;
	if (restoreFocus) document.getElementById('menu-toggle')?.focus();
}

function onKeydown(event: KeyboardEvent) {
	if (event.key === 'Escape') closeMenu(true);
}

watch(language, value => {
	document.documentElement.lang = value === 'pt' ? 'pt-BR' : 'en';
}, { immediate: true });

onMounted(() => {
	mediaQuery = window.matchMedia('(max-width: 56.25em)');
	syncViewport();
	mediaQuery.addEventListener('change', syncViewport);
	window.addEventListener('keydown', onKeydown);
	observer = new IntersectionObserver(entries => {
		for (const entry of entries) {
			if (entry.isIntersecting) visible.add(entry.target.id);
			else visible.delete(entry.target.id);
		}
		const first = sectionIds.find(id => visible.has(id));
		if (first) activeSection.value = first;
	}, { rootMargin: '-18% 0px -45% 0px' });
	for (const id of sectionIds) {
		const section = document.getElementById(id);
		if (section) observer.observe(section);
	}
});

onUnmounted(() => {
	mediaQuery?.removeEventListener('change', syncViewport);
	window.removeEventListener('keydown', onKeydown);
	observer?.disconnect();
});
</script>

<template>
	<Navbar :menu-open="isMenuOpen" @toggle-menu="isMenuOpen = !isMenuOpen" />
	<div class="layout">
		<main class="content" :inert="isMobile && isMenuOpen">
			<About />
			<Projects />
			<Experience />
			<Skills />
			<Contact />
		</main>
		<button v-if="isMobile && isMenuOpen" class="menu-backdrop" aria-label="Close menu" tabindex="-1" @click="closeMenu(true)"></button>
		<Sidebar :open="isMenuOpen" :mobile="isMobile" :active-section="activeSection" @navigate="closeMenu(true)" />
	</div>
</template>

<style lang="scss">
@use "./assets/scss/main.scss";
@use "./assets/scss/mixins" as *;
@use "./assets/scss/variables" as *;

.layout {
	display: grid;
	grid-template-columns: minmax(0, 1fr) var(--sidebar-width);
	gap: var(--column-gap);
	align-items: start;
	padding: calc(var(--header-height) + 9.6rem) var(--page-padding) 8rem;
}

.content {
	min-width: 0;
	max-width: 110rem;
	display: flex;
	flex-direction: column;
	gap: clamp(6rem, 8vw, 15rem);
	overflow-wrap: anywhere;
}

.menu-backdrop { display: none; }

@include respond(tab-port) {
	.layout {
		display: block;
		padding-block: calc(var(--header-height) + 3.6rem) 4rem;
	}
	.content { gap: 6rem; }
	.menu-backdrop {
		display: block;
		position: fixed;
		inset: var(--header-height) 0 0;
		z-index: 20;
		background: rgba($color-text, .4);
		border: 0;
	}
}
</style>
