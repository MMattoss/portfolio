<script setup lang="ts">
import { Analytics } from '@vercel/analytics/vue';
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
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
const { language, messages } = useLanguage();
const activeSection = ref('about');
let mediaQuery: MediaQueryList;
let scrollFrame = 0;
let previousOverflow: string | undefined;
const sectionIds = ['about', 'projects', 'experience', 'skills', 'contact'];

function syncViewport() {
	isMobile.value = mediaQuery.matches;
	if (!isMobile.value) isMenuOpen.value = false;
}

function closeMenu(restoreFocus = false) {
	if (!isMenuOpen.value) return;
	isMenuOpen.value = false;
	if (restoreFocus) document.getElementById('menu-toggle')?.focus({ preventScroll: true });
}

function updateActiveSection() {
	const threshold = (document.querySelector('.navbar')?.getBoundingClientRect().bottom ?? 0) + 32;
	let current = 'about';
	for (const id of sectionIds) {
		const section = document.getElementById(id);
		if (section && section.getBoundingClientRect().top <= threshold) current = id;
	}
	if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = 'contact';
	activeSection.value = current;
}

function scheduleActiveSection() {
	if (scrollFrame) return;
	scrollFrame = requestAnimationFrame(() => {
		scrollFrame = 0;
		updateActiveSection();
	});
}

function onKeydown(event: KeyboardEvent) {
	if (event.key === 'Escape') closeMenu(true);
}

watch(language, value => {
	document.documentElement.lang = value === 'pt' ? 'pt-BR' : 'en';
	void nextTick(scheduleActiveSection);
}, { immediate: true });

watch(() => isMobile.value && isMenuOpen.value, open => {
	if (open) {
		previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
	} else if (previousOverflow !== undefined) {
		document.body.style.overflow = previousOverflow;
		previousOverflow = undefined;
	}
}, { flush: 'sync' });

onMounted(() => {
	mediaQuery = window.matchMedia('(max-width: 56.25em)');
	syncViewport();
	mediaQuery.addEventListener('change', syncViewport);
	window.addEventListener('keydown', onKeydown);
	window.addEventListener('scroll', scheduleActiveSection, { passive: true });
	window.addEventListener('resize', scheduleActiveSection);
	window.addEventListener('hashchange', scheduleActiveSection);
	updateActiveSection();
});

onUnmounted(() => {
	mediaQuery?.removeEventListener('change', syncViewport);
	window.removeEventListener('keydown', onKeydown);
	window.removeEventListener('scroll', scheduleActiveSection);
	window.removeEventListener('resize', scheduleActiveSection);
	window.removeEventListener('hashchange', scheduleActiveSection);
	cancelAnimationFrame(scrollFrame);
	if (previousOverflow !== undefined) document.body.style.overflow = previousOverflow;
});
</script>

<template>
	<Analytics />
	<Navbar :menu-open="isMenuOpen" @toggle-menu="isMenuOpen = !isMenuOpen" />
	<div class="layout">
		<main class="content" :inert="isMobile && isMenuOpen">
			<About />
			<Projects />
			<Experience />
			<Skills />
			<Contact />
		</main>
		<button v-if="isMobile && isMenuOpen" class="menu-backdrop" :aria-label="messages.header.close" tabindex="-1" @click="closeMenu(true)"></button>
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
