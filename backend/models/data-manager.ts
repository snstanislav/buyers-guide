
import { Collection } from "mongodb";
import type { Sort } from "mongodb"
import { getDataSource } from "./connection-manager.js"
import type RetailOutlet from "./RetailOutlet";

async function getCollection(): Promise<Collection | null> {
    const db = await getDataSource();
    return db ? db.collection("retailOutlets") : null;
}

export async function extractAll() {
    const collection = await getCollection();
    if (collection) {
        const result = await collection.find().toArray();
        console.log(result);
        return result;
    }
}

export async function addNewItem(item: RetailOutlet) {
    const collection = await getCollection();
    if (collection) {
        await collection.insertOne(item);
    }
}

export async function deleteItem(itemId: object) {
    const collection = await getCollection();
    if (collection) {
        await collection.deleteOne(itemId);
    }
}

// For search (name, address, telephone) and simple filters (specialization,  ownership) requested from UI
export async function searchItems(item: RetailOutlet) {
    const collection = await getCollection();
    if (collection) {
        let request: Record<string, unknown> = {};
        Object.entries(item).forEach(element => {
            if (element[1] != "") {
                request[element[0]] = { $regex: element[1], $options: "i" }
            }
        });
        const result = await collection.find(request).toArray();
        //console.log(result);
        return result;
    }
}

export async function sortItems(propName: string, order: 1 | -1) {
    const collection = await getCollection();
    if (collection) {
        const result = await collection.find({}).sort({ [propName]: order } as Sort).toArray();
        //for (let elem of result) console.log(elem.telephone);
        return result;
    }
}


//sortItems("telephone", -1)
/*searchItems({
    name: 'AAA',
    address: '',
    telephone: '',
    specialization: '',
    ownership: '',
    workingHours: ''
})*/
/*addNewItem({
    name: 'OIOjhdlnk',
    address: 'Einestr. 1, 010101 Berlin',
    telephone: '03333388881',
    specialization: 'Food',
    ownership: 'GmbH',
    workingHours: '04:00-18:00'
})
addNewItem({
    name: 'AAAAAsfsdfsd',
    address: 'Bestestr. 1, 010101 Berlin',
    telephone: '044444441',
    specialization: 'Food',
    ownership: 'GmbH',
    workingHours: '03:00-18:00'
})*/
//extractAll()