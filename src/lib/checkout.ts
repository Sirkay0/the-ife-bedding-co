import { z } from 'zod'
import { SITE } from '@/config/site'
import { formatNaira } from '@/lib/format'

export const NIGERIAN_STATES = [
  'Lagos', 'FCT Abuja', 'Ogun', 'Oyo', 'Osun', 'Ondo', 'Ekiti', 'Rivers', 'Anambra', 'Enugu',
  'Delta', 'Edo', 'Kaduna', 'Kano', 'Kwara', 'Abia', 'Adamawa', 'Akwa Ibom', 'Bauchi', 'Bayelsa',
  'Benue', 'Borno', 'Cross River', 'Ebonyi', 'Gombe', 'Imo', 'Jigawa', 'Katsina', 'Kebbi', 'Kogi',
  'Nasarawa', 'Niger', 'Plateau', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
] as const

/** 0803 123 4567, 08031234567, +234 803 123 4567 and 2348031234567 are all accepted. */
const NIGERIAN_MOBILE = /^(?:\+?234|0)([789][01]\d{8})$/

export function normalizePhone(input: string): string | null {
  const match = input.replace(/[\s()\-.]/g, '').match(NIGERIAN_MOBILE)
  return match ? `+234${match[1]}` : null
}

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(80, 'That name is too long.'),
  phone: z
    .string()
    .trim()
    .refine((value) => normalizePhone(value) !== null, {
      message: 'Please enter a valid Nigerian phone number (e.g. 0803 123 4567).',
    })
    .transform((value) => normalizePhone(value) as string),
  state: z.enum(NIGERIAN_STATES, { message: 'Please select your delivery state.' }),
  city: z
    .string()
    .trim()
    .min(2, 'Please enter your city or area (e.g. Lekki, Ikeja, Wuse II).')
    .max(80, 'That is too long.'),
  streetAddress: z
    .string()
    .trim()
    .min(5, 'Please enter a detailed delivery street address.')
    .max(160, 'Please keep the address under 160 characters.'),
  orderNote: z.string().trim().max(300, 'Please keep your note under 300 characters.'),
})

export type CheckoutInput = z.input<typeof checkoutSchema>
export type CheckoutValues = z.output<typeof checkoutSchema>

export interface OrderLine {
  brand: string
  name: string
  dimensions: string
  thickness: string
  quantity: number
  unitPrice: number
  lineTotal: number
}

/** A short reference both sides can quote, e.g. SO-261231-K7QD. */
export function createOrderReference(now = new Date(), random: () => number = Math.random): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  const date = `${pad(now.getFullYear() % 100)}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789' // no 0/O/1/I, easy to read out loud
  const code = Array.from({ length: 4 }, () => alphabet[Math.floor(random() * alphabet.length)]).join('')
  return `SO-${date}-${code}`
}

interface MessageInput {
  customer: CheckoutValues
  lines: OrderLine[]
  subtotal: number
  reference: string
}

const plural = (count: number) => `${count} ${count === 1 ? 'item' : 'items'}`

function buildMessage({ customer, lines, subtotal, reference }: MessageInput, compact: boolean): string {
  const itemLines = lines.flatMap((line, index) =>
    compact
      ? [`${index + 1}. ${line.name} (${line.dimensions}, ${line.thickness}) x${line.quantity} = ${formatNaira(line.lineTotal)}`]
      : [
          `${index + 1}. ${line.brand}: ${line.name}`,
          `   Size: ${line.dimensions} | Option: ${line.thickness}`,
          `   Qty: ${line.quantity} × ${formatNaira(line.unitPrice)} = ${formatNaira(line.lineTotal)}`,
        ],
  )
  const count = lines.reduce((total, line) => total + line.quantity, 0)

  return [
    `Hello ${SITE.name}! 🛏️`,
    '',
    `*NEW ORDER REQUEST* (Ref: ${reference})`,
    `Customer: ${customer.fullName}`,
    `Phone: ${customer.phone}`,
    `Delivery to: ${customer.streetAddress}, ${customer.city}, ${customer.state} State`,
    '',
    '*Order Items:*',
    ...itemLines,
    '',
    `*Subtotal (${plural(count)}): ${formatNaira(subtotal)}* (delivery fee not included)`,
    ...(customer.orderNote ? ['', `Order Note: ${customer.orderNote}`] : []),
    '',
    'Please confirm availability, the delivery fee and the delivery time. Thank you!',
  ].join('\n')
}

/** The WhatsApp message. Very large carts fall back to one line per item so the link stays a safe length. */
export function buildOrderMessage(input: MessageInput): string {
  const full = buildMessage(input, false)
  return encodeURIComponent(full).length <= 3000 ? full : buildMessage(input, true)
}
