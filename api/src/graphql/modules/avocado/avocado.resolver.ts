import { createHash } from 'node:crypto'
import { baseModelResolver } from '../base/base.resolver.js'
import type { Avocado, AvoCreateInput } from './avocado.model.js'

const avos: Avocado[] = [
  {
    createdAt: new Date(),
    updatedAt: null,
    deletedAt: null,
    name: 'Pijksd jkdskajda',
    id: 'kjsdkadjsk',
    sku: 'kjsdkadjskasd',
    price: 1.23,
    image: '/images/avo.png',
    attributes: {
      description: 'djshjdashdjksahdsakjhdjka jkhadjkasmhdasj kljsdkljadskljads',
      shape: 'round',
      hardiness: 'hard',
      taste: 'sweet'
    }
  }
]

export function findAll(): Avocado[] {
  return avos
}

export function findOne(
  _parent: unknown,
  { id }: { id: string }
): Avocado | null {
  return avos.find((avocado) => avocado.id === id) || null
}

export const resolver: Record<keyof Avocado, (parent: Avocado) => unknown> = {
  ...baseModelResolver,
  id: (parent) => parent.id,
  sku: (parent) => parent.sku,
  name: (parent) => parent.name,
  price: (parent) => parent.price,
  image: (parent) => parent.image,
  attributes: (parent) => ({
    description: parent.attributes.description,
    shape: parent.attributes.shape,
    hardiness: parent.attributes.hardiness,
    taste: parent.attributes.taste
  })
}


export function createAvo(
  _parent: unknown,
  {
    data,
  }: {
    data: AvoCreateInput
  }
): Avocado {
  const currentLength = avos.length
  const newAvo: Avocado = {
    id: String(currentLength + 1),
    sku: createHash('sha256')
      .update(data.name, 'utf-8')
      .digest('base64')
      .slice(-6),
    createdAt: new Date(),
    updatedAt: new Date(),
    deletedAt: null,
    name: data.name,
    price: data.price,
    image: data.image,
    attributes: {
      description: data.description ?? null,
      shape: data.shape ?? null,
      hardiness: data.hardiness ?? null,
      taste: data.taste ?? null
    }
  }

  avos.push(newAvo)
  return newAvo
}
