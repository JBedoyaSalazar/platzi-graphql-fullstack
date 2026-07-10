import * as avo from './modules/avocado/avocado.resolver.js'
import * as baseModel from './modules/base/base.resolver.js'
import * as scalars from './modules/base/scalars.model.js'

const resolvers = {
  ...scalars,
  Query: {
    avo: avo.findOne,
    avos: avo.findAll
  },
  Mutation: {
    createAvo: avo.createAvo
  },
  BaseModel: baseModel.resolver,
  Avocado: avo.resolver
}

export default resolvers
