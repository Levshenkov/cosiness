import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { ukUALocale } from '@sanity/locale-uk-ua'
import { project } from './project.js'

export default defineConfig({
  name: 'default',
  title: 'Шишкін',
  projectId: '5xbc3h81',
  dataset: 'production',
  plugins: [
    structureTool({
      title: 'Проєкти',
      structure: S => S.documentTypeList('project')
        .title('Проєкти')
        .defaultOrdering([{ field: 'order', direction: 'asc' }])
    }),
    ukUALocale()
  ],
  schema: { types: [project] }
})
