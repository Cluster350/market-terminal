// Prüfregeln für die Oberfläche: React-Hooks-Regeln (echte Fehlerquelle) und die üblichen TypeScript-Prüfungen
// ohne Stilfragen. Aufruf: npm run lint
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";

export default tseslint.config(
  { ignores: ["dist", "dist-static", "node_modules"] },
  {
    files: ["src/**/*.{ts,tsx}"],
    extends: [...tseslint.configs.recommended],
    plugins: { "react-hooks": reactHooks },
    // eslint-disable-Kommentare für exhaustive-deps bleiben als Hinweis an der Stelle stehen
    linterOptions: { reportUnusedDisableDirectives: "off" },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "off", // bewusst gesteuerte Abhängigkeiten (Refs, stabile Callbacks)
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-non-null-assertion": "off",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_", caughtErrors: "none" }],
    },
  },
);
