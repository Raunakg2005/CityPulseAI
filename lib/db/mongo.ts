import { MongoClient, type Db } from "mongodb"

const uri = process.env.MONGODB_URI
const dbName = process.env.MONGODB_DB_NAME || "citypulse"

let client: MongoClient | null = null
let _db: Db | null = null

export async function getDb(): Promise<Db> {
  if (_db) return _db
  if (!uri) {
    throw new Error("[v0] MONGODB_URI is not set")
  }
  if (!client) {
    client = new MongoClient(uri)
  }
  if (!client.topology) {
    await client.connect()
  }
  _db = client.db(dbName)
  return _db
}
