import { createHash } from 'node:crypto'
import { baseModelResolver } from '../base/base.resolver.js'
import type { Avocado, AvoCreateInput } from './avocado.model.js'
import { prisma } from '../../../prisma.js'

export async function findAll(): Promise<Avocado[]> {
  return prisma.avocado.findMany({
    include: { attributes: true }
  })
}

export async function findOne(
  _parent: unknown,
  { id }: { id: string }
): Promise<Avocado | null> {
  return prisma.avocado.findUnique({
    where: { id },
    include: { attributes: true }
  })
}

export const resolver: Omit<
  Record<keyof Avocado, (parent: Avocado) => unknown>,
  'attributesId'
> = {
  ...baseModelResolver,
  id: (parent) => parent.id,
  sku: (parent) => parent.sku,
  name: (parent) => parent.name,
  price: (parent) => parent.price,
  image: (parent) => parent.image,
  attributes: (parent) => ({
    id: parent.attributes.id,
    description: parent.attributes.description,
    shape: parent.attributes.shape,
    hardiness: parent.attributes.hardiness,
    taste: parent.attributes.taste
  })
}

export async function createAvo(
  _parent: unknown,
  {
    data,
  }: {
    data: AvoCreateInput
  }
): Promise<Avocado> {
  const sku = createHash('sha256')
    .update(data.name, 'utf-8')
    .digest('base64')
    .slice(-6)

  return prisma.avocado.create({
    data: {
      name: data.name,
      sku,
      price: data.price,
      image: data.image,
      attributes: {
        create: {
          description: data.description ?? null,
          shape: data.shape ?? null,
          hardiness: data.hardiness ?? null,
          taste: data.taste ?? null
        }
      }
    },
    include: {
      attributes: true
    }
  })
}


