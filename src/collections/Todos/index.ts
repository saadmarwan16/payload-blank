import { CollectionConfig, slugField } from 'payload'

export const Todos: CollectionConfig = {
  slug: 'todos',
  admin: {
    preview: () => 'http://localhost:3000?preview=true',
    livePreview: {
      url: () => 'http://localhost:3000?preview=true',
    },
  },
  hooks: {
    afterChange: [],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 750,
      },
    },
    maxPerDoc: 50,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
    },
    {
      name: 'completed',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'details',
      type: 'richText',
      required: false,
    },
    slugField(),
  ],
}
