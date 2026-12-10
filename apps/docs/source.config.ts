import { defineConfig, defineDocs } from 'fumadocs-mdx/config'

export const docs = defineDocs({ dir: 'src/content', meta: { files: ['**/meta.json'] } })
export default defineConfig()
