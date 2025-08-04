import dotenv from "dotenv";
dotenv.config();
import { MongoClient, Db } from "mongodb";

const uri: string = process.env.MONGO_URI ? process.env.MONGO_URI : "mongodb://localhost:27017/";
const client = new MongoClient(uri);
let cachedDb: Db | null = null;

export async function getDataSource(): Promise<Db | undefined> {
    try {
        if (!cachedDb) {
            await client.connect();
            cachedDb = client.db("general");
            console.log("CONNECTED\n")
        }
        return cachedDb;
    } catch (error) {
        console.error("Connection failed...\n", error);
        await client.close();
        return undefined;
    }
}

export async function closeDataSource() {
    await client.close();
}


/*
process.on("SIGINT", async () => {
  await closeDb();
  console.log("MongoDB connection closed.");
  process.exit(0);
});
// SIGINT, SIGTERM
*/