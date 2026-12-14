<script setup lang="ts">
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';

const { messages } = useLanguage();
const experience = computed(() => messages.value.experience);
</script>

<template>
	<section id="experience" class="experience">
		<h1 class="experience__title section-title">{{ experience.title }}</h1>
		<p class="experience__intro">{{ experience.intro }}</p>

		<article v-for="job in experience.items" :key="job.id" class="experience__item">
			<h3 class="experience__role">{{ job.role }}</h3>
			<p v-if="job.company" class="experience__company">{{ job.company }}</p>
			<p class="experience__period">{{ job.period }}</p>
			<p class="experience__description">{{ job.description }}</p>
		</article>
	</section>
</template>

<style lang="scss" scoped>
@use "../../assets/scss/variables" as *;

.experience {
	&__intro {
		margin-bottom: 2rem;
	}

	&__item {
		display: flex;
		flex-direction: column;
		gap: .6rem;
		padding-block: 1.6rem 2rem;
		border-top: 1px solid rgba($color-text, .25);
	}

	&__role {
		font-family: "IBM Plex Mono", monospace;
		font-size: 2.5rem;
		font-weight: 500;
	}

	&__company,
	&__period {
		font-family: "IBM Plex Mono", monospace;
		font-size: 1.3rem;
	}

	&__description {
		line-height: 1.6;
	}
}
</style>