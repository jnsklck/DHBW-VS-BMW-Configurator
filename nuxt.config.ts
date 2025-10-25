// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	modules: [
		"@nuxt/content",
		"@nuxt/eslint",
		"@nuxt/image",
		"@nuxt/scripts",
		"@nuxt/test-utils",
		"@nuxt/ui",
	],

    fonts: {
        families: [
            {
                name: 'Rajdhani',
                provider: 'local',
            }
        ],
    },
	devtools: { enabled: true },

	css: ['~/assets/css/main.css'],
	compatibilityDate: "2025-07-15",
});
