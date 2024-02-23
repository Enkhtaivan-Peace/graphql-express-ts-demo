// import { ResolverContext } from '../../_types'
// import { MutationResolvers } from '../../generated-types'
import { addCategory } from '../../controllers/category.graph-controller'
export const saveCategory = async (root: any, args: any, context: any) => {
    console.log(root, args, context)
    const res = await addCategory(args.input)
    return res
}
