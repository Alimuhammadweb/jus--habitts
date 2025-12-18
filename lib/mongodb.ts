import { MongoClient, type Db } from "mongodb"

const uri =
  process.env.MONGODB_URI ||
  "mongodb+srv://elbek4561_db_user:K2SN2nQsMzvuCOT6@cluster0.mvbeldr.mongodb.net/taxi_bot?appName=Cluster0"

let cachedClient: MongoClient | null = null
let cachedDb: Db | null = null

/**
 * MongoDB bazasiga ulanish
 * Bu funksiya connection pool ishlatadi va bir marta ulanish yaratadi
 * @returns {Promise<{client: MongoClient, db: Db}>} MongoDB client va database
 */
export async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb }
  }

  try {
    const client = await MongoClient.connect(uri, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 10000,
    })
    const db = client.db("taxi_bot")

    cachedClient = client
    cachedDb = db

    console.log("[MongoDB] Successfully connected to database")
    return { client, db }
  } catch (error) {
    console.error("[MongoDB] Connection error:", error)
    cachedClient = null
    cachedDb = null
    throw new Error(`Failed to connect to MongoDB: ${error instanceof Error ? error.message : "Unknown error"}`)
  }
}

/**
 * Database obyektini olish
 * @returns {Promise<Db>} MongoDB database
 */
export async function getDb() {
  const { db } = await connectToDatabase()
  return db
}
