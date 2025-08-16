import React, { useState, useEffect } from 'react';
import type RetailOutlet from '../../shared/interfaces/RetailOutlet';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Menu from './components/Menu/Menu';
import AddItemControl from "./components/AddItemControl/AddItemControl";
import ContentTableList from "./components/ContentTableList/ContentTableList";

const API_ROUTES = {
  DATA: "/api/data",
  QUERY: {
    ADD: "/api/query/add",
    DELETE: "/api/query/delete",
    SEARCH: "/api/query/search",
    SORT: "/api/query/sort"
  }
}

function App() {
  const [data, setData] = useState<RetailOutlet[] | []>([]);
  const [refreshVersion, setRefreshVersion] = useState(0);

  useEffect(() => {
    fetch(API_ROUTES.DATA)
      .then((res) => res.json())
      .then((json: RetailOutlet[]) => setData(json))
      .catch((err) => console.error("Error fetching data: ", err));
  }, [refreshVersion]);

  async function addNewItem(newItemToAdd: RetailOutlet) {
    try {
      const res = await fetch(API_ROUTES.QUERY.ADD, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newItemToAdd })
      });
      setRefreshVersion(v => v + 1);
      if (!res.ok) {
        throw new Error(`Server errorat App.tsx -> addNewItem: ${res.status}`);
      }
      return await res.status;
    } catch (err) {
      console.error("Error at App.tsx -> addNewItem: ", err);
      throw err;
    }
  }

  async function deleteItem(id: string) {
    try {
      const res = await fetch(API_ROUTES.QUERY.DELETE, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      if (!res.ok) {
        console.error(`Server error ${res.status}`);
        throw new Error(`Server error at App.tsx -> deleteItem: ${res.status}`);
      }
      setRefreshVersion(v => v + 1);
      return await res.status;
    } catch (err) {
      console.error("Error at App.tsx -> deleteItem: ", err);
      throw err;
    }
  }

  async function searchItem(searchSrc: RetailOutlet) {
    try {
      const url = new URL(API_ROUTES.QUERY.SEARCH, window.location.origin);
      url.searchParams.set("name", searchSrc.name || "");
      url.searchParams.set("address", searchSrc.address || "");
      url.searchParams.set("phone", searchSrc.phone || "");
      url.searchParams.set("specialization", searchSrc.specialization || "");
      url.searchParams.set("ownership", searchSrc.ownership || "");

      await fetch(API_ROUTES.QUERY.SEARCH, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ searchSrc })
      }).then((res) => {
        if (!res.ok) {
          console.error(`Server error ${res.status}`);
          throw new Error(`Server error at App.tsx -> searchItem: ${res.status}`);
        }
        return res.json()
      }).then((json: RetailOutlet[]) => {
        setData(json)
      })
        .catch((err) => console.error(`Fetching error at App.tsx -> searchItem: \n`, err));
    } catch (err) {
      console.error("Error at App.tsx -> searchItem: ", err);
      throw err;
    }
  }

  async function sortItems(propName: string, order: 1 | -1) { 
    try {
      const url = new URL(API_ROUTES.QUERY.SORT, window.location.origin);
      url.searchParams.set("propName", propName);
      url.searchParams.set("order", order.toString());
      await fetch(url).then((res) => {

        if (!res.ok) {
          console.error(`Server error ${res.status}`);
          throw new Error(`Server error at App.tsx -> sortItems: ${res.status}`);
        }
        return res.json()
      }).then((json: RetailOutlet[]) => {
        setData(json)
      })
        .catch((err) => console.error(`Fetching error at App.tsx -> sortItems: \n`, err));
    } catch (err) {
      console.error("Error at App.tsx -> sortItems: ", err);
      throw err;
    }
  }

  return (
    <div id="main-wrapper">
      <header id="page-header" className="d-flex flex-row">
        <img className="d-block m-0" src="header-logo.png" alt="Website logo" />
        {/* <Menu />*/}
      </header>

      <section id="data-manager-wrapper" className="d-flex flex-column p-4">
        <div id="addItemSection" className="pb-3">
          <AddItemControl contentList={data} addItemFunc={addNewItem} />
        </div>

        <div id="tableListSection" className="py-3">
          <ContentTableList contentList={data} deleteItemFunc={deleteItem} searchItemFunc={searchItem} sortItemsFunc={sortItems} />
        </div>
      </section>

    </div>
  );
}

export default App;