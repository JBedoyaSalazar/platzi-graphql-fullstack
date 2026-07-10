import type { BaseModel } from './base.model.js'

type FieldResolver<TParent, TResult> = (parent: TParent) => TResult

export const baseModelResolver = {
  id: (parent) => parent.id,
  createdAt: (parent) => parent.createdAt,
  updatedAt: (parent) => parent.updatedAt,
  deletedAt: (parent) => parent.deletedAt,
} satisfies Record<keyof BaseModel, FieldResolver<BaseModel, unknown>>

export const resolver = {
  __resolveType(parent: BaseModel): string | null {
    if ('sku' in parent) {
      return 'Avocado'
    }

    return null
  },
}
