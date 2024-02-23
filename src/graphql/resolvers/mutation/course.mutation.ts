// import { ResolverContext } from '../../_types'
// import { MutationResolvers } from '../../generated-types'
import { addCourse } from '../../controllers/course.graph-controller'

export const saveCourse = async (root: any, args: any, context: any) => {
    console.log(root, args, context)

    const res = await addCourse(args.input)
    return res
}
