<script setup lang="ts">
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';

const { messages } = useLanguage();
const about = computed(() => messages.value.about);
</script>

<template>
	<section id="about" class="about">
		<h1 class="about__title section-title">{{ about.title }}</h1>

		<article class="about__description">
			<p v-for="paragraph in about.paragraphs" :key="paragraph" class="about__description__paragraph">
				{{ paragraph }}
			</p>
		</article>

		<article class="about__project">
			<h2 class="about__project__title">{{ about.currentWork.title }}</h2>
			<a class="about__project__link" href="https://github.com/MMattoss/integration-platform" target="_blank" rel="noopener noreferrer">
				{{ about.currentWork.linkLabel }}
			</a>
			<p class="about__project-description">{{ about.currentWork.description }}</p>
		</article>
	</section>
</template>

<style lang="scss">
@use "../../assets/scss/variables" as *;

.about {
	&__description {
		display: flex;
		flex-direction: column;
		gap: 2.5rem;
		margin-bottom: 4rem;
	}

	&__project {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;

		&__title {
			font-size: 2.6rem;
			font-weight: 500;
		}

		&__link {
			color: $color-text;
		}
	}
}
</style>