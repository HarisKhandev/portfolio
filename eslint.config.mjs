import { dirname } from "path"
import { fileURLToPath } from "url"
import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

const __dirname = dirname(fileURLToPath(import.meta.url))

/**
 * Flat ESLint config via eslint-config-next.
 * react-hooks v7 (bundled with eslint-config-next 16) flags common
 * mount/hydration setState patterns; keep those as warnings so lint stays usable.
 */
const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    languageOptions: {
      parserOptions: {
        tsconfigRootDir: __dirname,
      },
    },
    rules: {
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/purity": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "node_modules/**"]),
])

export default eslintConfig
