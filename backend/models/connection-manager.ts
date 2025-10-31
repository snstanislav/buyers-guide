/**
 * @fileoverview MongoDB connection manager
 * @author Stanislav Snisar
 * @version 1.0.0
 * @created 08.2024
 * @module models/connection-manager
 * 
 * @description Manages MongoDB database connections with connection pooling
 * 
 * @exports {Function} getDataSource - Retrieves database connection instance
 * @exports {Function} closeDataSource - Closes active database connection
 * 
 * @property {string} uri - MongoDB connection string from environment variables
 * @property {MongoClient} client - MongoDB client instance
 * @property {Db} cachedDb - Cached database connection
 * 
 * @example
 * // Usage
 * const db = await getDataSource();
 * // ... perform operations
 * await closeDataSource();
 */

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