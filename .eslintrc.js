module.exports = {
  root: true,
  env: {
    es6: true
  },
  extends: ['eslint:recommended', 'plugin:import/recommended', 'plugin:react/recommended', 'plugin:react-hooks/recommended', 'plugin:@typescript-eslint/recommended', 'prettier'],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module'
  },
  plugins: ['@typescript-eslint', 'react', 'react-hooks', 'import'],
  settings: {
    react: {
      version: 'detect'
    },
    'import/resolver': {
      node: {
        extensions: ['.js', '.ts', '.tsx']
      }
    }
  },
  rules: {
    'import/order': ['warn', {alphabetize: {order: 'asc', caseInsensitive: true}, 'newlines-between': 'always'}],
    'react/prop-types': 'off'
  }
};
