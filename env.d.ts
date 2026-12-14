/// <reference types="vite/client" />
declare const BASE_URL: string;
declare const APP_VERSION: string;
declare const NODE_ENV: string;

// vue-select 4 ships no type declarations, and @types/vue-select only covers v3 (Vue 2)
declare module 'vue-select';
