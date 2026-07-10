import type { Avocado as PrismaAvocado, Attributes as PrismaAttributes } from '@prisma/client'

export type Attributes = PrismaAttributes

export type Avocado = PrismaAvocado & {
  attributes: Attributes
}

export type AvoCreateInput = Pick<Avocado, 'name' | 'price' | 'image'> & {
  description?: string | null
  shape?: string | null
  hardiness?: string | null
  taste?: string | null
}

