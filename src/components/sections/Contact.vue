<script setup lang="ts">
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';

const { messages } = useLanguage();
const contact = computed(() => messages.value.contact);
</script>

<template>
	<section id="contact" class="contact">
		<h1 class="contact__title section-title">{{ contact.title }}</h1>
		<p class="contact__intro">{{ contact.intro }}</p>

		<ul class="contact__links">
			<li v-for="link in contact.links" :key="link.id" class="contact__link-item">
				<h3 class="contact__link-title">{{ link.title }}</h3>
				<a class="contact__link" :href="link.href">{{ link.label }}</a>
			</li>
		</ul>

		<section class="contact__resume">
			<h3 class="contact__resume-title">{{ contact.resume.title }}</h3>
			<p class="contact__resume-description">{{ contact.resume.description }}</p>
		</section>
	</section>
</template>

<style lang="scss">
@use "../../assets/scss/variables" as *;

.contact {
	&__intro {
		margin-bottom: 2rem;
	}

	&__links {
		list-style: none;
		padding: 0;
	}

	&__link-item,
	&__resume {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		padding-block: 1.6rem 2rem;
		border-top: 1px solid rgba($color-text, .25);
	}

	&__link-title,
	&__resume-title {
		font-family: "IBM Plex Mono", monospace;
		font-size: 2.5rem;
		font-weight: 500;
	}

	&__link {
		font-family: "IBM Plex Mono", monospace;
		font-size: $default-font-size;
		color: $color-text;
		text-decoration: underline;
		overflow-wrap: anywhere;
		transition: color .2s ease;

		&:hover {
			color: $color-accent;
		}
	}

	&__resume-description {
		line-height: 1.6;
	}
}
</style>