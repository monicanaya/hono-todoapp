import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3"
import { PrismaClient } from "../generated/client.js"

//prisma-client: itu butuh engine, nah untuk komunikasi dgn postgre,myslt itu butuh adapter, agar bisa komunikasi 

if (!process.env.DATABASE_URL) {
    throw new Error('Create the DATABASE_URL in .env and make sure the env is loaded properly')
}

const adapter = new PrismaBetterSqlite3 ({
    url: process.env.DATABASE_URL
})

export const prisma = new PrismaClient ({ adapter })
