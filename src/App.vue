<script setup lang="ts">
import Navbar from './components/Navbar.vue';
import About from './components/sections/About.vue';
import Contact from './components/sections/Contact.vue';
import Experience from './components/sections/Experience.vue';
import Projects from './components/sections/Projects.vue';
import Skills from './components/sections/Skills.vue';
import Sidebar from './components/Sidebar.vue';

</script>

<template>
	<Navbar />
	<Sidebar />

	<main class="content">
		<About />
		<Projects />
		<Experience />
		<Skills />
		<Contact />
	</main>
</template>

<style lang="scss">
@use "./assets/scss/main.scss";

.content {
	display: flex;
	flex-direction: column;
	gap: 15rem;
	padding-block: 10rem;
}

.content:last-child {
	margin-bottom: -10rem;
}
</style>
