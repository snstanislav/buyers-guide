/**
 * @fileoverview Table component displaying retail outlet data
 * @author Stanislav Snisar
 * @version 1.0.0
 * @created 08.2024
 * @module components/ContentTableList
 * 
 * @component ContentTableList
 * @description Displays retail outlet data in a sortable and searchable table
 * 
 * @param {Object} props - Component props
 * @param {RetailOutlet[]} props.contentList - List of retail outlets to display
 * @param {Function} props.deleteItemFunc - Function to delete an item
 * @param {Function} props.searchItemFunc - Function to search items
 * @param {Function} props.sortItemsFunc - Function to sort items
 * 
 * @example
 * // Usage
 * <ContentTableList 
 *   contentList={data}
 *   deleteItemFunc={handleDelete}
 *   searchItemFunc={handleSearch}
 *   sortItemsFunc={handleSort}
 * />
 * 
 * @returns {JSX.Element} A table displaying retail outlet data
 */

import React, { useState, useEffect, ReactElement } from "react";
import type RetailOutlet from "../../../../shared/interfaces/RetailOutlet";
import SearchField from "../../components/SearchField/SearchField";
import "./ContentTableList.scss"

type OrderType = { order: 1 | -1 | 0, ico: ReactElement<HTMLAnchorElement> | null }

export default function ContentTableList({ contentList, deleteItemFunc, searchItemFunc, sortItemsFunc }: { contentList: RetailOutlet[], deleteItemFunc: any, searchItemFunc: any, sortItemsFunc: any }) {
    const [resultList, setResultList] = useState<ReactElement[] | undefined>(undefined);
    const [currentItem, setCurrentItem] = useState<RetailOutlet | undefined>(undefined);

    const ascOrd: OrderType = {
        order: 1, ico: (<a className="btn btn-link my-0 mx-2 px-0 pb-3" onClick={handleDescSort}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-sort-alpha-down" viewBox="0 0 16 16">
                <path fillRule="evenodd" d="M10.082 5.629 9.664 7H8.598l1.789-5.332h1.234L13.402 7h-1.12l-.419-1.371zm1.57-.785L11 2.687h-.047l-.652 2.157z" />
                <path d="M12.96 14H9.028v-.691l2.579-3.72v-.054H9.098v-.867h3.785v.691l-2.567 3.72v.054h2.645zM4.5 2.5a.5.5 0 0 0-1 0v9.793l-1.146-1.147a.5.5 0 0 0-.708.708l2 1.999.007.007a.497.497 0 0 0 .7-.006l2-2a.5.5 0 0 0-.707-.708L4.5 12.293z" />
            </svg></a>)
    }

    const descOrd: OrderType = {
        order: -1, ico: <a className="btn btn-link my-0 mx-2 px-0 pb-3" onClick={handleAscSort}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-sort-alpha-up-alt" viewBox="0 0 16 16">
                <path d="M12.96 7H9.028v-.691l2.579-3.72v-.054H9.098v-.867h3.785v.691l-2.567 3.72v.054h2.645z" />
                <path fillRule="evenodd" d="M10.082 12.629 9.664 14H8.598l1.789-5.332h1.234L13.402 14h-1.12l-.419-1.371zm1.57-.785L11 9.688h-.047l-.652 2.156z" />
                <path d="M4.5 13.5a.5.5 0 0 1-1 0V3.707L2.354 4.854a.5.5 0 1 1-.708-.708l2-1.999.007-.007a.5.5 0 0 1 .7.006l2 2a.5.5 0 1 1-.707.708L4.5 3.707z" />
            </svg></a>
    }

    const [nameSortOrder, setNameSortOrder] = useState<OrderType>(ascOrd);

    function handleAscSort() {
        setNameSortOrder(ascOrd)
        sortItemsFunc("name", ascOrd.order)
    }

    function handleDescSort() {
        setNameSortOrder(descOrd)
        sortItemsFunc("name", descOrd.order)
    }

    const [formInput, setFormInput] = useState<RetailOutlet>({
        _id: "",
        name: "",
        address: "",
        phone: "",
        specialization: "",
        ownership: "",
        workingHours: ""
    });

    useEffect(() => {
        let tableContent: any[] = []
        contentList = [...contentList.reverse()]
        contentList.forEach((item, index) => {

            tableContent.push(
                <tr key={`row${index + 1}`}>
                    <th className="table-col-id">{index + 1}</th>
                    <td className="table-col-name">{item.name}</td>
                    <td className="table-col-addr">{item.address}</td>
                    <td className="table-col-phone">{item.phone}</td>
                    <td className="table-col-spec">{item.specialization}</td>
                    <td className="table-col-own">{item.ownership}</td>
                    <td className="table-col-hours">{item.workingHours}</td>
                    <td className="table-col-delete">
                        <button type="button" className="btn btn-outline-secondary px-1 py-0 border-0" data-bs-toggle="modal" data-bs-target="#confirmDeleteModal" onClick={() => setCurrentItem(item)}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-trash" viewBox="0 0 16 16">
                                <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" />
                                <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" />
                            </svg>
                        </button>
                    </td>
                </tr>
            )
        })
        setResultList(tableContent);
    }, [contentList])

    async function handleDelete(id: any) {
        try {
            await deleteItemFunc(id);
        } catch (err) {
            console.error("Error at handleDelete(): ", err);
        }
    }

    async function handleSearchFieldChange(e: React.ChangeEvent<HTMLInputElement>, srcName: keyof RetailOutlet) {
        let value: string = e.target.value.trim().toLowerCase();
        const searchSrc: RetailOutlet = {
            _id: formInput._id,
            name: formInput.name,
            address: formInput.address,
            phone: formInput.phone,
            specialization: formInput.specialization,
            ownership: formInput.specialization,
            workingHours: formInput.workingHours
        }

        setFormInput(prev => ({ ...prev, [srcName]: value }))
        searchSrc[srcName] = value;
        searchItemFunc(searchSrc);
    }

    function clearAllSearchFields() {
        const emptyFields = {
            _id: "",
            name: "",
            address: "",
            phone: "",
            specialization: "",
            ownership: "",
            workingHours: ""
        };
        setFormInput(emptyFields)
        searchItemFunc(emptyFields);
    }

    return (
        <section>
            <table className="table table-striped">
                <thead>
                    <tr id="interactRow">
                        <th scope="col" className="table-col-id">
                            <div className="py-2"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-search" viewBox="0 0 16 16"><path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                            </svg></div>
                        </th>
                        <th scope="col" className="table-col-name">
                            <SearchField key="nameSearchKey" changeFieldFunc={(e: React.ChangeEvent<HTMLInputElement>) => { handleSearchFieldChange(e, "name") }} value={formInput.name} placeholderMsg="type a name..." />

                        </th>
                        <th scope="col" className="table-col-addr">
                            <SearchField key="addrSearchKey" changeFieldFunc={(e: React.ChangeEvent<HTMLInputElement>) => { handleSearchFieldChange(e, "address") }} value={formInput.address} placeholderMsg="type an address..." />

                        </th>
                        <th scope="col" className="table-col-phone">
                            <SearchField key="phoneSearchKey" changeFieldFunc={(e: React.ChangeEvent<HTMLInputElement>) => { handleSearchFieldChange(e, "phone") }} value={formInput.phone} placeholderMsg="type a phone..." />

                        </th>
                        <th scope="col" className="table-col-spec">
                            <SearchField key="specSearchKey" changeFieldFunc={(e: React.ChangeEvent<HTMLInputElement>) => { handleSearchFieldChange(e, "specialization") }} value={formInput.specialization} placeholderMsg="a specialization..." />

                        </th>
                        <th scope="col" className="table-col-own">
                            <SearchField key="ownSearchKey" changeFieldFunc={(e: React.ChangeEvent<HTMLInputElement>) => { handleSearchFieldChange(e, "ownership") }} value={formInput.ownership} placeholderMsg="an ownership..." />
                        </th>
                        <th scope="col" className="table-col-hours">
                            <button type="button" className="btn btn-secondary btn-sm" onClick={clearAllSearchFields}>Clear search</button>
                        </th>
                        <th scope="col" className="table-col-delete"></th>
                    </tr>
                    <tr id="titleRow">
                        <th scope="col" className="table-col-id">#</th>
                        <th scope="col" className="table-col-name">Name
                            {nameSortOrder.ico}
                        </th>
                        <th scope="col" className="table-col-addr">Address</th>
                        <th scope="col" className="table-col-phone">Phone</th>
                        <th scope="col" className="table-col-spec">Specialization</th>
                        <th scope="col" className="table-col-own">Ownership</th>
                        <th scope="col" className="table-col-hours">Working Hours</th>
                        <th scope="col" className="table-col-delete"></th>
                    </tr>
                </thead>
                <tbody>
                    {resultList}
                </tbody>
            </table>

            <div className="modal fade" id="confirmDeleteModal" tabIndex={-1} aria-labelledby="exampleModalLabel" aria-hidden="true">
                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="exampleModalLabel">Confirm delete</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            You're trying to delete <span className="fw-bold">{currentItem?.name}</span> from database. <br />
                            Are you sure?
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                            <button type="button" className="btn btn-primary" data-bs-dismiss="modal" onClick={() => { currentItem && handleDelete(currentItem._id) }}>Confirm</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}