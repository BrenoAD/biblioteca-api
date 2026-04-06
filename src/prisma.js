require("dotenv/config")

const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');
const { PrismaClient } = require("../generated/prisma/client");

const connetionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaBetterSqlite3({ url: connetionString });
const prisma = new PrismaClient({ adapter });

module.exports = {prisma}
