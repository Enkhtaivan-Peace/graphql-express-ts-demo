// @/connection.ts
import { Sequelize } from 'sequelize-typescript'
import dotenv from 'dotenv'
import { Todo } from '../../features/todo/todo.model'
import { Course } from '../../features/course/course.model'
import { User } from '../../features/user/user.model'
import { Admin } from '../../features/admin/admin.model'
import { Category } from '../../features/category/category.model'

dotenv.config()
const connection = new Sequelize({
    dialect: 'mysql',
    host: process.env.HOST,
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    logging: false,
    models: [User, Admin, Category, Course, Todo],
    pool: {
        max: 10,
        min: 0,
        acquire: 60000,
        idle: 10000,
    },
})

export default connection
