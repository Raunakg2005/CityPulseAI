import { MongoClient, type Db } from "mongodb"

// Environment variables are provided by Vercel in production
// and by .env.local in development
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
    console.log('[v0] Creating new MongoDB client...')
    client = new MongoClient(uri)
    await client.connect()
    console.log('[v0] MongoDB client connected successfully')
  }
  
  _db = client.db(dbName)
  console.log('[v0] Using database:', dbName)
  return _db
}
