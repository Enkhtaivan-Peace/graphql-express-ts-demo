import { ResolverContext } from '../../_types'
import { QueryResolvers } from '../../generated-types'
import { getCourseList } from '../../controllers/course.graph-controller'

export const getCourses: QueryResolvers<ResolverContext> = async (
    root: any,
    args: any,
    context: any
) => {
    const courses = await getCourseList()
    return courses
}
