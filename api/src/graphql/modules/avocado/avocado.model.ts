import type { BaseModel } from '../base/base.model.js'

export type Attributes = {
  description: string | null
  shape: string | null
  hardiness: string | null
  taste: string | null
}

export type Avocado = BaseModel & {
  name: string
  sku: string
  price: number
  image: string
  attributes: Attributes
}

export type AvoCreateInput = Pick<Avocado, 'name' | 'price' | 'image'> & {
  description?: string | null
  shape?: string | null
  hardiness?: string | null
  taste?: string | null
}
