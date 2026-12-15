import { bindings, defineConfig } from "cf/config";

// Cloudflare Worker settings (replaces wrangler.jsonc). Used by `astro dev`,
// `astro build`, `astro preview` and `cf deploy`.
export default defineConfig({
	worker: {
		name: "bilingual-astro-site",
		compatibilityDate: "2026-12-01",
		compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
		observability: {
			enabled: true,
		},
		env: {
			// Cloudflare Email Service, used by the contact form (src/pages/api/contact.ts).
			// The allowlists mean this Worker can only send from the site's noreply address
			// to the business inbox, so the form can never be used to email anyone else.
			// Keep them in sync with `email` in src/config.js.
			EMAIL: bindings.sendEmail({
				allowedSenderAddresses: ["noreply@astro-template.jeffzalischi.com"],
				allowedDestinationAddresses: ["info@astro-template.jeffzalischi.com"],
			}),
			ASSETS: bindings.assets(),
		},
	},
});
