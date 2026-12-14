<script setup lang="ts">
import { useLanguage } from '../composables/useLanguage';

const { language, messages } = useLanguage();
</script>

<template>
	<div class="sidebar">
		<h2 class="sidebar__title">{{ messages.header.monogram }}</h2>

		<ul class="sidebar__list">
			<li class="sidebar__list__item">
				<a href="#about" class="sidebar__list__item__link">
					{{ messages.navigation.about }}
				</a>
			</li>
			<li class="sidebar__list__item">
				<a href="#projects" class="sidebar__list__item__link">
					{{ messages.navigation.projects }}
				</a>
			</li>
			<li class="sidebar__list__item">
				<a href="#experience" class="sidebar__list__item__link">
					{{ messages.navigation.experience }}
				</a>
			</li>
			<li class="sidebar__list__item">
				<a href="#skills" class="sidebar__list__item__link">
					{{ messages.navigation.skills }}
				</a>
			</li>
			<li class="sidebar__list__item">
				<a href="#contact" class="sidebar__list__item__link">
					{{ messages.navigation.contact }}
				</a>
			</li>
		</ul>

		<div class="sidebar__lang">
			<button v-on:click="language = 'en'" :class="{ active: language === 'en' }" class="sidebar__lang__btn">
				{{ messages.language.en }}
			</button>
			/
			<button v-on:click="language = 'pt'" :class="{ active: language === 'pt' }" class="sidebar__lang__btn">
				{{ messages.language.pt }}
			</button>
		</div>
	</div>
</template>

<style scoped lang="scss">
@use "../assets/scss/variables" as *;

.active {
	color: $color-accent !important;
}

.sidebar {
	width: 26rem;
	height: 55rem;
	background-color: $color-sidebar;
	padding: 3.5rem 4rem;
	position: fixed;
	right: 8rem;
	top: 14rem;

	&__title {
		color: $color-white;
		text-decoration: underline;
		text-transform: capitalize;
		font-weight: 700;
		font-size: 3.6rem;
	}

	&__list {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 2.2rem;
		margin-top: 4rem;
		margin-bottom: 10.8rem;

		&__item {

			&__link {
				color: $color-white;
				text-decoration: none;
				font-size: 2.4rem;

				&:hover {
					text-decoration: underline;
					color: $color-accent;
					cursor: pointer;
				}
			}
		}
	}

	&__lang {
		color: $color-white;
		font-family: 'IBM Plex Mono', monospace;
		font-size: 1.6rem;
		font-weight: 400;

		&__btn {
			color: $color-white;
			background-color: transparent;
			border: none;
			font-family: 'IBM Plex Mono', monospace;
			font-size: 1.6rem;
			font-weight: 400;

			&:hover {
				color: $color-accent;
				cursor: pointer;
			}
		}
	}
}
</style>