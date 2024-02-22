import knex from './db'

const INTERVAL = 4 * 60 * 60 * 1000 // 4 цаг
const START_TIME = new Date('2023-08-31T09:00:00.000Z').getTime()

knex.table('job').truncate()

const companyIds: any = knex.table('company').pluck('id')

const jobs = []
for (let n = 1; n <= 50; n++) {
    jobs.push({
        id: n.toString().padStart(12, '0'),
        companyId: companyIds[n % companyIds.length],
        title: `Зар ${n}`,
        description: `Зарын дугаар: #${n}`,
        createdAt: new Date(START_TIME + n * INTERVAL).toISOString(),
    })
}

knex.table('job').insert(jobs)

process.exit()
