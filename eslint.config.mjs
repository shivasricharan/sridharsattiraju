import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

const config = [...next, ...ts, { ignores: [".next/**", ".netlify/**", "node_modules/**", "next-env.d.ts", "test-results/**"] }];
export default config;
