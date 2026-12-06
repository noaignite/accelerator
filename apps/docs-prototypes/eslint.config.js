import nextConfig from '@noaignite/style-guide/eslint/next'

export default [
  ...nextConfig,
  { ignores: ['.source/**', 'content/**', 'public/**', '.next/**', 'next-env.d.ts'] },
]
