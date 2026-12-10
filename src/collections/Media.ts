import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  admin: {
    group: 'Studio & Portfolio',
    description: 'Use short, descriptive filenames for new uploads, such as black-pendant-light.webp.',
  },
  upload: {
    staticDir: 'public/media',
    disableLocalStorage: Boolean(process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN),
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        height: 300,
        position: 'centre',
      },
      {
        name: 'card',
        width: 768,
        height: 512,
        position: 'centre',
      },
      {
        name: 'featured',
        width: 1920,
        height: 1080,
        position: 'centre',
      },
    ],
    adminThumbnail: 'thumbnail',
    mimeTypes: ['image/*', 'video/*'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: {
        description: 'Describe what is visible, including relevant finishes, colours or room details.',
      },
    },
    {
      name: 'caption',
      type: 'text',
    },
  ],
}
