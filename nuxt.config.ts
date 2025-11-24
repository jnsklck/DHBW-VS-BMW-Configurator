// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    modules: [
        "@nuxt/content",
        "@nuxt/eslint",
        "@nuxt/image",
        "@nuxt/scripts",
        "@nuxt/test-utils",
        "@nuxt/ui",
        '@nuxt/icon',
    ],

    fonts: {
        families: [
            {
                name: 'Rajdhani',
                provider: 'local',
            }
        ],
    },
    devtools: {
        enabled: true,

        timeline: {
            enabled: true,
        },
    },

    css: ['~/assets/css/main.css'],
    compatibilityDate: "2025-07-15",

    app: {
        head: {
            title: 'BMW Website + Configurator',
            htmlAttrs: {
                lang: 'de',
            },
            meta: [
                {name: 'description', content: 'The BMW Website + Configurator'}
            ],
            link: [
                {rel: 'icon', type: 'image/x-icon', href: '/favicon.ico'}
            ],
        },
    },
});