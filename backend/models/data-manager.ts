/**
 * @fileoverview High-level data access and manipulation utilities for retail outlets
 * @author Stanislav Snisar
 * @version 1.0.0
 * @created 08.2024
 * @module models/data-manager
 * 
 * @description Encapsulates business-level operations that interact with the database connection. 
 * Exposes functions used by API routes to perform CRUD, search and sort operations on the "retail outlets" collection.
 *
 * @typedef {import('../../shared/interfaces/RetailOutlet').default} RetailOutlet
 *
 * @exports {Function} extractAll - Returns all retail outlet documents
 * @exports {Function} addNewItem - Inserts a new retail outlet document
 * @exports {Function} deleteItem - Deletes an outlet by its id
 * @exports {Function} searchItems - Performs filtered search based on provided criteria
 * @exports {Function} sortItems - Returns sorted list by given property and order
 */

import { Collection } from "mongodb";
import { type Sort, ObjectId } from "mongodb"
import { getDataSource } from "./connection-manager.js"
import type RetailOutlet from "../../shared/interfaces/RetailOutlet";

async function getCollection(): Promise<Collection | null> {
    const db = await getDataSource();
    return db ? db.collection("retailOutlets") : null;
}

export async function extractAll() {
    const collection = await getCollection();
    if (collection) {
        const result = await collection.find().toArray();
        return result;
    }
}

export async function addNewItem(item: RetailOutlet): Promise<void> {
    const collection = await getCollection();
    if (collection) {
        await collection.insertOne(item);
    }
}

export async function deleteItem(itemId: string): Promise<void> {
    const collection = await getCollection();
    if (collection) {
        await collection.deleteOne({ "_id": new ObjectId(itemId) });
    }
}

// For search (name, address, phone) and simple filters (specialization,  ownership) requested from UI
export async function searchItems(item: RetailOutlet)/*: Promise<RetailOutlet[]>*/ {
    const collection = await getCollection();
    if (collection) {
        let request: Record<string, unknown> = {};
        Object.entries(item).forEach(element => {
            if (element[1] != "") {
                const safeTerm = element[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                request[element[0]] = { $regex: safeTerm, $options: "i" }
            }
        });
        const result = await collection.find(request).toArray();
        return result;
    }
    return [];
}

export async function sortItems(propName: string, order: 1 | -1) {
    console.log("SORT DB")
    const collection = await getCollection();
    if (collection) {
        const result = await collection.find({}).sort({ [propName]: order } as Sort).toArray();
        //for (let elem of result) console.log(elem.phone);
        return result;
    }
}


//sortItems("phone", -1)
/*searchItems({
    name: 'AAA',
    address: '',
    phone: '',
    specialization: '',
    ownership: '',
    workingHours: ''
})*/
/*addNewItem({
    name: 'OIOjhdlnk',
    address: 'Einestr. 1, 010101 Berlin',
    phone: '03333388881',
    specialization: 'Food',
    ownership: 'GmbH',
    workingHours: '04:00-18:00'
})
addNewItem({
    name: 'AAAAAsfsdfsd',
    address: 'Bestestr. 1, 010101 Berlin',
    phone: '044444441',
    specialization: 'Food',
    ownership: 'GmbH',
    workingHours: '03:00-18:00'
})*/
//extractAll()