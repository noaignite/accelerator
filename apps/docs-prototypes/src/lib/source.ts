import { loader } from 'fumadocs-core/source'
import { docs } from '../../.source/server'

export const source = loader({
  baseUrl: '/prototype',
  source: docs.toFumadocsSource(),
})
