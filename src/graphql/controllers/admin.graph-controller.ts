import { Admin } from '../../entities/admin/admin.model'

export const getAdminList = async () => {
    const admins = await Admin.findAll()
    return admins
}

// export const addCategory = async (payload: Category) => {
//   const category: Category = await Category.create({ ...payload });
//   return category;
// };
