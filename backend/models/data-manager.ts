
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

// For search (name, address, telephone) and simple filters (specialization,  ownership) requested from UI
export async function searchItems(item: RetailOutlet)/*: Promise<RetailOutlet[]>*/ {
    const collection = await getCollection();
    if (collection) {
        let request: Record<string, unknown> = {};
        Object.entries(item).forEach(element => {
            if (element[1] != "") {
                request[element[0]] = { $regex: element[1], $options: "i" }
            }
        });
        const result = await collection.find(request).toArray();
        return result;
        /*const retailArr: RetailOutlet[] = []
        result.forEach(item => retailArr.push(
            {
                _id: item._id,
                name: item.name,
                address: item.address,
                telephone: item.telephone,
                specialization: item.specialization,
                ownership: item.ownership,
                workingHours: item.workingHours
            }
        ))
        //console.log(result);
        return retailArr;*/
    }
    return [];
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