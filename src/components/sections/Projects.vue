<script setup lang="ts">
import { computed } from 'vue';
import { useLanguage } from '../../composables/useLanguage';

const { messages } = useLanguage();
const projects = computed(() => messages.value.projects);
</script>

<template>
	<section id="projects" class="projects">
		<h1 class="projects__title section-title">{{ projects.title }}</h1>
		<p class="projects__intro">{{ projects.intro }}</p>

		<article v-for="project in projects.items" :id="project.id" :key="project.id" class="projects__item">
			<div class="projects__item__heading">
				<span class="projects__item__heading__number">{{ project.number }}</span>
				/
				<h3 class="projects__item__heading__title">{{ project.title }}</h3>
			</div>
			<p class="projects__context">{{ project.context }}</p>
			<p class="projects__description">{{ project.description }}</p>

			<ul class="projects__technologies">
				<li v-for="technology in project.technologies" :key="technology" class="projects__technology">
					{{ technology }}
				</li>
			</ul>

			<ul class="projects__links">
				<li v-for="link in project.links" :key="link.id" class="projects__link-label">
					<a :href="link.url" target="_blank" rel="noopener noreferrer">
						{{ link.label }}
					</a>
				</li>
			</ul>
		</article>
	</section>
</template>

<style lang="scss" scoped>
@use "../../assets/scss/variables" as *;

.projects {
	&__intro {
		margin-bottom: 2rem;
	}

	&__item {
		display: flex;
		flex-direction: column;
		gap: .6rem;
		padding-block: 1.6rem 2rem;
		border-top: 1px solid rgba($color-text, .25);

		&__heading {
			display: flex;
			align-items: baseline;
			flex-wrap: wrap;
			font-family: "IBM Plex Mono", monospace;
			font-size: clamp(2rem, 2vw, 2.5rem);
			font-weight: 500;
			gap: 1rem;

			&__title {
				font-size: inherit;
				font-weight: inherit;
			}
		}
	}

	&__context {
		font-family: "IBM Plex Mono", monospace;
		font-size: 1.3rem;
	}

	&__description {
		line-height: 1.6;
	}

	&__technologies,
	&__links {
		display: flex;
		flex-wrap: wrap;
		list-style: none;
		font-family: "IBM Plex Mono", monospace;
		font-size: 1.3rem;
		gap: .5rem;
	}

	&__technology,
	&__link-label {
		&:not(:last-child)::after {
			content: "/";
			margin-left: .5rem;
		}
	}

	&__links {
		margin-top: .4rem;
	}

	&__link-label {
		a {
			color: $color-text;
			text-decoration: underline;
			transition: color .2s ease;
			cursor: pointer;

			&:hover {
				color: $color-accent;
			}
		}
	}
}
</style>