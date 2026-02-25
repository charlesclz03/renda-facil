import next from 'eslint-config-next/core-web-vitals';

const config = [
	...next,
	{
		rules: {
			// Import/export rules
			'import/order': ['error', {
				'groups': ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
				'newlines-between': 'always',
				'alphabetize': { 'order': 'asc', 'caseInsensitive': true }
			}],
			'import/no-unused-modules': ['error', { 'unusedExports': true }],
			
			// React rules
			'react/jsx-no-useless-fragment': ['error', { 'allowExpressions': true }],
			'react-hooks/exhaustive-deps': 'warn',
			'react/no-unescaped-entities': 'off', // Allow quotes in JSX
			
			// Next.js specific
			'@next/next/no-html-link-for-pages': 'error',
			'@next/next/no-img-element': 'error',
			
			// General code quality
			'no-unused-vars': ['error', { 'argsIgnorePattern': '^_' }],
			'prefer-const': 'error',
			'no-var': 'error',
			
			// TypeScript specific
			'@typescript-eslint/no-unused-vars': ['error', { 'argsIgnorePattern': '^_' }],
			'@typescript-eslint/no-explicit-any': 'warn',
			'@typescript-eslint/prefer-nullish-coalescing': 'error',
			'@typescript-eslint/prefer-optional-chain': 'error',
			
			// Accessibility
			'jsx-a11y/alt-text': 'error',
			'jsx-a11y/aria-props': 'error',
			'jsx-a11y/aria-proptypes': 'error',
			'jsx-a11y/aria-unsupported-elements': 'error',
			'jsx-a11y/role-has-required-aria-props': 'error',
			'jsx-a11y/role-supports-aria-props': 'error',
		}
	}
];

export default config;
