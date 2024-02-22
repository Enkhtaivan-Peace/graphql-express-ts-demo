import knexObject from 'knex'

const knex = knexObject({
    client: 'better-sqlite3', // or 'better-sqlite3'
    connection: {
        filename: './mydb.sqlite',
    },
})

knex.on('query', ({ sql, bindings }: any) => {
    console.log('[Query] ', knex.raw(sql, bindings).toQuery())
})

export default knex
