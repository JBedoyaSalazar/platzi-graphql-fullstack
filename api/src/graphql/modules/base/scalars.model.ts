import { GraphQLScalarType, Kind } from 'graphql'

function coerceDateTime(value: unknown): Date {
  if (value instanceof Date) {
    return value
  }

  if (typeof value === 'string' || typeof value === 'number') {
    const date = new Date(value)

    if (!Number.isNaN(date.getTime())) {
      return date
    }
  }

  throw new TypeError('DateTime must be a valid Date, string, or timestamp')
}

export const DateTime = new GraphQLScalarType({
  name: 'DateTime',
  description: 'ISO-8601 date-time scalar',
  serialize(value: unknown): string {
    return coerceDateTime(value).toISOString()
  },
  parseValue(value: unknown): Date {
    return coerceDateTime(value)
  },
  parseLiteral(ast): Date {
    if (ast.kind !== Kind.STRING && ast.kind !== Kind.INT) {
      throw new TypeError('DateTime literal must be a string or timestamp')
    }

    return coerceDateTime(ast.value)
  },
})
