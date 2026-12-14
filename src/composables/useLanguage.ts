import { computed, ref } from 'vue';
import en from '../locales/en.json';
import pt from '../locales/pt-BR.json';

const language = ref<'en' | 'pt'>('en');
const locales = { en, pt };
const messages = computed(() => locales[language.value]);

export function useLanguage() {
	return { language, messages };
}
