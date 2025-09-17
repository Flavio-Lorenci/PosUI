// ESLint v9 flat config using compatibility layer to reuse existing config
import { FlatCompat } from '@eslint/eslintrc';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const compat = new FlatCompat({ baseDirectory: __dirname });

const config = [
    {
        ignores: ['node_modules', '.next', 'out', 'dist', 'coverage'],
    },
    ...compat.extends('next/core-web-vitals', 'prettier'),
    {
        rules: {
            '@next/next/no-img-element': 'off',
        },
    },
];

export default config;
