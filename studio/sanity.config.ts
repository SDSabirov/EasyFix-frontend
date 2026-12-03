import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {dataset, projectId} from './project'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'Easy Fix Appliance',
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('PPC landing pages')
              .schemaType('ppcPage')
              .child(S.documentTypeList('ppcPage').title('PPC landing pages')),
          ]),
    }),
  ],
  schema: {types: schemaTypes},
})
