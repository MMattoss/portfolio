<script setup lang="ts">
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';

const { messages } = useLanguage();
const skills = computed(() => messages.value.skills);
</script>

<template>
	<section id="skills" class="skills">
		<h1 class="skills__title section-title">{{ skills.title }}</h1>
		<p class="skills__intro">{{ skills.intro }}</p>

		<section v-for="category in skills.categories" :key="category.id" class="skills__category">
			<h3 class="skills__category-title">{{ category.title }}</h3>
			<ul class="skills__technologies">
				<li v-for="technology in category.technologies" :key="technology" class="skills__technology">
					{{ technology }}
				</li>
			</ul>
		</section>
	</section>
</template>

<style lang="scss">
@use "../../assets/scss/variables" as *;

.skills {
	&__intro {
		margin-bottom: 2rem;
	}

	&__category {
		display: flex;
		flex-direction: column;
		gap: .6rem;
		padding-block: 1.6rem 2rem;
		border-top: 1px solid rgba($color-text, .25);
	}

	&__category-title {
		font-family: "IBM Plex Mono", monospace;
		font-size: 2.5rem;
		font-weight: 500;
	}

	&__technologies {
		display: flex;
		flex-wrap: wrap;
		list-style: none;
		font-size: $default-font-size;
		line-height: 1.6;
		gap: .5rem;
	}

	&__technology {
		&:not(:last-child)::after {
			content: "/";
			margin-left: .5rem;
		}
	}
}
</style>