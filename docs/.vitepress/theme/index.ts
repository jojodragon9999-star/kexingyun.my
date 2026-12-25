import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import HomeLanding from './components/HomeLanding.vue';
import FaqSection from './components/FaqSection.vue';
import HelpSearchBox from './components/HelpSearchBox.vue';
import RegisterCta from './components/RegisterCta.vue';
import './styles/design-system.css';

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('HomeLanding', HomeLanding);
    app.component('FaqSection', FaqSection);
    app.component('HelpSearchBox', HelpSearchBox);
    app.component('RegisterCta', RegisterCta);
  }
} satisfies Theme;
