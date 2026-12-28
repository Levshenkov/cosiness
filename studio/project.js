import { defineArrayMember, defineField, defineType } from 'sanity'

const langs = [['uk', 'Українська'], ['ru', 'Російська'], ['en', 'Англійська'], ['pl', 'Польська']]

const translated = (name, title, type, options = {}) => defineField({
  name,
  title,
  type: 'object',
  description: 'Обовʼязкова лише українська. Якщо переклад порожній, сайт покаже український текст.',
  options: { columns: options.columns ?? 1 },
  fields: langs.map(([id, label]) => defineField({
    name: id,
    title: label,
    type,
    ...(type === 'text' ? { rows: 4 } : {}),
    validation: rule => options.required && id === 'uk' ? rule.required() : rule
  }))
})

export const project = defineType({
  name: 'project',
  title: 'Проєкт',
  type: 'document',
  initialValue: { kind: 'private', order: 100 },
  fields: [
    translated('title', 'Назва', 'string', { required: true, columns: 2 }),
    defineField({
      name: 'kind',
      title: 'Сторінка на сайті',
      type: 'string',
      options: {
        layout: 'radio',
        list: [{ title: 'Житлова архітектура та інтерʼєри', value: 'private' }, { title: 'Громадська архітектура та інтерʼєри', value: 'commercial' }]
      },
      validation: rule => rule.required()
    }),
    defineField({
      name: 'cover',
      title: 'Обкладинка',
      description: 'Фото на плитці. Кнопка обрізки дозволяє вибрати головну точку кадру.',
      type: 'image',
      options: { hotspot: true, accept: 'image/*' },
      validation: rule => rule.required()
    }),
    defineField({
      name: 'gallery',
      title: 'Галерея',
      description: 'Можна перетягнути одразу кілька фото. Обкладинка додається до галереї автоматично.',
      type: 'array',
      options: { layout: 'grid' },
      of: [defineArrayMember({ type: 'image', options: { accept: 'image/*' } })]
    }),
    translated('description', 'Опис', 'text'),
    defineField({
      name: 'order',
      title: 'Порядок',
      description: 'Менше число — вище на сайті.',
      type: 'number',
      validation: rule => rule.required()
    })
  ],
  orderings: [{ name: 'site', title: 'Як на сайті', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'title.uk', kind: 'kind', order: 'order', media: 'cover' },
    prepare: ({ title, kind, order, media }) => ({
      title,
      subtitle: `${order ?? '—'} · ${kind === 'commercial' ? 'Громадська архітектура та інтерʼєри' : 'Житлова архітектура та інтерʼєри'}`,
      media
    })
  }
})
