import { ResolverContext } from '../../_types'
import { QueryResolvers } from '../../generated-types'
import { getCategoryList } from '../../controllers/category.graph-controller'

export const getCategories: QueryResolvers<ResolverContext> = async (
    root: any,
    args: any,
    context: any
) => {
    const categories = await getCategoryList()
    return categories
}
