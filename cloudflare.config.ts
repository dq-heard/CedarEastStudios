import { bindings, defineConfig } from "cf/config";

/**
 * Secret-like files were detected but not read or migrated: .env, dist/server/.dev.vars. Only `secrets.required` entries are migrated.
 * @see https://developers.cloudflare.com/workers/configuration/secrets/
 */

export default defineConfig({
	worker: {
		name: "cedareaststudios",
		compatibilityDate: "2026-10-30",
		env: {
			SESSION: bindings.kv({
				id: "04b18957ef05415eb83f7a119ec82570",
			}),
		},
	},
});
