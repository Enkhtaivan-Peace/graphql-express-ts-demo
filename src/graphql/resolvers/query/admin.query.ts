// import { ResolverContext } from '../../_types'
// import { QueryResolvers, Admin } from '../../generated-types'
import { getAdminList } from '../../controllers/admin.graph-controller'

export const getAdmins = async (root: any, args: any, context: any) => {
    console.log(root, args, context)

    const admins = await getAdminList()
    return admins
}
