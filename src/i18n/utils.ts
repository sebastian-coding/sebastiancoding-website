import {defaultLang, ui} from './ui';
import type {Lang} from './routes';

export function useTranslations(lang: Lang) {
    return function t(key: keyof typeof ui[typeof defaultLang]) {
        return ui[lang][key] || ui[defaultLang][key];
    };
}
