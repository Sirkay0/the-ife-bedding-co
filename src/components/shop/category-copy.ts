import type { Category } from '@/types/product'

export const CATEGORY_COPY: Record<
  Category,
  { title: string; heading: string; description: string; intro: string }
> = {
  mattresses: {
    title: 'Mattresses',
    heading: 'Mattresses',
    description:
      'Orthopedic, semi-orthopedic and spring mattresses from Green Earth, Prestige and Vono. Many sizes and thicknesses, delivered nationwide.',
    intro:
      'Full orthopedic to spring, from Green Earth, Prestige & Vono. Choose the size and thickness that fit your bed.',
  },
  pillows: {
    title: 'Pillows',
    heading: 'Pillows',
    description:
      'Fibre, memory foam and executive pillows from Green Earth, Prestige and Vono. Delivered nationwide.',
    intro: 'Fibre, memory foam and executive pillows: the right one for every neck.',
  },
  bedding: {
    title: 'Bedding & Accessories',
    heading: 'Bedding & Accessories',
    description:
      'Bedsheets, duvet covers, bedcovers, Mackintosh protectors and mattress toppers. Delivered nationwide.',
    intro: 'Bedsheets, duvets, bedcovers, Mackintosh protectors and mattress toppers.',
  },
}
