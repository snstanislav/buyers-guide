/**
 * @fileoverview Express server entry point for the Buyers Guide backend.
 * @author Stanislav Snisar
 * @version 1.0.0
 * @created 08.2024
 * @module app
 *
 * @description Configures and starts an Express HTTP server.
 *
 * @requires ./models/data-manager
 * @requires ../shared/interfaces/RetailOutlet
 *
 * @constant {Object} API_ROUTES - Application route constants:
 *  - GET  /api/data            -> returns all items
 *  - POST /api/query/add       -> adds a new item (expects { newItemToAdd })
 *  - POST /api/query/delete    -> deletes an item by id (expects { id })
 *  - POST /api/query/search    -> searches items (expects { searchSrc })
 *  - GET  /api/query/sort      -> sorts items (query params: propName, order)
 *
 * @returns {import('express').Application} configured Express application
 */

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { addNewItem, deleteItem, extractAll, searchItems, sortItems } from './models/data-manager.js';
import type RetailOutlet from "../shared/interfaces/RetailOutlet";
import cors from "cors";

const API_ROUTES = {
  DATA: "/api/data",
  QUERY: {
    ADD: "/api/query/add",
    DELETE: "/api/query/delete",
    SEARCH: "/api/query/search",
    SORT: "/api/query/sort"
  }
}

const app = express();
const PORT = process.env.PORT || 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.static(path.join(__dirname, '../frontend/build')));

app.get(API_ROUTES.DATA, async (req, res) => {
  try {
    const data = await extractAll();
    res.json(data);
  } catch (err) {
    console.error(`Error at ${API_ROUTES.DATA}: `, err);
    res.status(500).json({ error: `Failed at ${API_ROUTES.DATA}...` });
  }
});

app.use(express.json());

app.post(API_ROUTES.QUERY.ADD, async (req, res) => {
  try {
    if (req.body) {
      const { newItemToAdd } = req.body;
      const result = await addNewItem(newItemToAdd);
      res.status(200).json(result);
    }
  } catch (err) {
    console.error(`Error at ${API_ROUTES.QUERY.ADD}: `, err);
    res.status(500).json({ error: `Failed at ${API_ROUTES.QUERY.ADD}...` });
  }
});

app.post(API_ROUTES.QUERY.DELETE, async (req, res) => {
  try {
    if (req.body) {
      const { id } = req.body;
      await deleteItem(id);
      res.status(200).json("Item successfully deleted");
    }
  } catch (err) {
    console.error(`Error at ${API_ROUTES.QUERY.DELETE}: `, err);
    res.status(500).json({ error: `Failed at ${API_ROUTES.QUERY.DELETE}...` });
  }
});

app.post(API_ROUTES.QUERY.DELETE, async (req, res) => {
  try {
    if (req.body) {
      const { id } = req.body;
      await deleteItem(id);
      res.status(200).json("Item successfully deleted");
    }
  } catch (err) {
    console.error(`Error at ${API_ROUTES.QUERY.DELETE}: `, err);
    res.status(500).json({ error: `Failed at ${API_ROUTES.QUERY.DELETE}...` });
  }
});

app.post(API_ROUTES.QUERY.SEARCH, async (req, res) => {
  try {
    if (req.body) {
      const { searchSrc } = req.body;
      const itemToSearch: RetailOutlet = searchSrc;
      const data = await searchItems(itemToSearch);
      res.json(data); ////
    }
  } catch (err) {
    console.error(`Error at ${API_ROUTES.QUERY.SEARCH}: `, err);
    res.status(500).json({ error: `Failed at ${API_ROUTES.QUERY.SEARCH}...` });
  }
});

app.get(API_ROUTES.QUERY.SORT, async (req, res) => {
  try {
    const { propName, order } = req.query;
    if (typeof propName === "string" && (order === "1" || order === "-1")) {
      const data = await sortItems(propName, Number.parseInt(order) as 1 | -1)
      console.log(res.json(data))

      //return res.json(data); //////
    }
  } catch (err) {
    console.error(`Error at ${API_ROUTES.QUERY.SORT}: `, err);
    res.status(500).json({ error: `Failed at ${API_ROUTES.QUERY.SORT}...` });
  }
});

app.get("/*splat", (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});