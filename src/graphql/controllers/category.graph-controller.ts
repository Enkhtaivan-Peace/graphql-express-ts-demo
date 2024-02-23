import { Category } from '../../entities/category/category.model'

export const getCategoryList = async () => {
    const categories = await Category.findAll()
    return categories
}

export const addCategory = async (payload: Category) => {
    const category: Category = await Category.create({ ...payload })
    return category
}
