import js from '@eslint/js';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import prettierConfig from 'eslint-config-prettier/flat';
import importPlugin from 'eslint-plugin-import';
import prettierPlugin from 'eslint-plugin-prettier';
import pluginVue from 'eslint-plugin-vue';

export default defineConfigWithVueTs(
  {
    ignores: ['node_modules/**', 'dist/**', 'logs/**']
  },
  js.configs.recommended,
  pluginVue.configs['flat/strongly-recommended'],
  vueTsConfigs.recommended,
  prettierConfig,
  importPlugin.flatConfigs.recommended,
  importPlugin.flatConfigs.typescript,
  {
    plugins: {
      prettier: prettierPlugin
    },
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        module: 'writable',
        umami: 'readonly'
      }
    },
    rules: {
      'prettier/prettier': ['warn'],
      // not needed for vue 3
      'vue/no-multiple-template-root': 'off',
      'padding-line-between-statements': [
        'warn',
        {
          blankLine: 'always',
          prev: '*',
          next: ['block', 'block-like', 'cjs-export', 'class', 'const', 'export', 'import', 'let', 'var']
        },
        {
          blankLine: 'always',
          prev: ['block', 'block-like', 'cjs-export', 'class', 'const', 'export', 'import', 'let', 'var'],
          next: '*'
        },
        { blankLine: 'any', prev: ['export', 'import'], next: ['export', 'import'] }
      ],
      'sort-imports': [
        'warn',
        {
          ignoreCase: false,
          ignoreDeclarationSort: true, // don't want to sort import lines, use eslint-plugin-import instead
          ignoreMemberSort: false,
          memberSyntaxSortOrder: ['none', 'all', 'multiple', 'single'],
          allowSeparatedGroups: true
        }
      ],
      'import/no-unresolved': 0,
      'import/order': [
        'warn',
        {
          groups: [
            'builtin', // Built-in imports (come from NodeJS native) go first
            'external', // <- External imports
            'internal', // <- Absolute imports
            ['sibling', 'parent'], // <- Relative imports, the sibling and parent types they can be mingled together
            'index', // <- index imports
            'unknown' // <- unknown
          ],
          'newlines-between': 'always',
          alphabetize: {
            /* sort in ascending order. Options: ["ignore", "asc", "desc"] */
            order: 'asc',
            /* ignore case. Options: [true, false] */
            caseInsensitive: true
          }
        }
      ]
    }
  }
);
