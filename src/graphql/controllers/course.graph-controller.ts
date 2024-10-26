import { Course } from '../../features/course/course.model'

export const getCourseList = async () => {
    const jobs = await Course.findAll()
    return jobs
}

export const addCourse = async (payload: Course) => {
    const category: Course = await Course.create({ ...payload })
    return category
}
