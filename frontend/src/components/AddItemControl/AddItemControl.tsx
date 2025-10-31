/**
 * @fileoverview Form component for adding new retail outlets
 * @author Stanislav Snisar
 * @version 1.0.0
 * @created 08.2024
 * @module components/AddItemControl
 * 
 * @component AddItemControl
 * @description Form component that handles creation of new retail outlet entries
 * 
 * @param {Object} props - Component props
 * @param {RetailOutlet[]} props.contentList - Current list of retail outlets
 * @param {Function} props.addItemFunc - Function to add new item to the database
 * 
 * @example
 * // Usage
 * <AddItemControl 
 *   contentList={data}
 *   addItemFunc={handleAdd}
 * />
 * 
 * @returns {JSX.Element} A form for adding new retail outlets
 */

import React, { useState, useRef, useEffect, ReactElement, ReactEventHandler } from "react";
import type RetailOutlet from "../../../../shared/interfaces/RetailOutlet";
import { Modal } from "bootstrap"

const allowedPhoneChars = /^[\d()+\-,\s]*$/;

export default function AddItemControl({ contentList, addItemFunc }: { contentList: RetailOutlet[], addItemFunc: any }) {

    const [nameErrMsg, setNameErrMsg] = useState<string>("");
    const [phoneCurrValue, setPhoneCurrValue] = useState<string>("");

    const [namesList, setNamesList] = useState<string[]>([]);
    const [specializationList, setSpecializationList] = useState<any[]>([]);
    const [ownershipList, setOwnershipList] = useState<any[]>([]);

    const addingItemDialogRef = useRef<HTMLDivElement | null>(null);
    const addingFormRef = useRef<HTMLFormElement | null>(null);

    useEffect(() => {
        // Names to check
        const existingNames: string[] = []
        contentList.forEach((item, index) => {
            existingNames.push(item.name.trim().toLowerCase())
        })
        setNamesList(existingNames);

        // Specializations to select
        const existingSpecializations: ReactElement[] = []
        contentList.forEach((item, index) => {
            if (index === 0 || contentList[index - 1].specialization.trim().toLowerCase() !== item.specialization.trim().toLowerCase()) {
                existingSpecializations.push(<option key={`row${index + 1}`} value={item.specialization} />);
            }
        })
        setSpecializationList(existingSpecializations);

        // Ownerships to select
        const existingOwnerships: ReactElement[] = []
        contentList.forEach((item, index) => {
            if (index === 0 || contentList[index - 1].ownership !== item.ownership) {
                existingOwnerships.push(<option key={`row${index + 1}`} value={item.ownership} />);
            }
        })
        setOwnershipList(existingOwnerships);

    }, [contentList])

    async function doSaving(e: React.MouseEvent) {
        e.preventDefault();

        if (addingFormRef.current) {
            if (!addingFormRef.current.checkValidity()) {
                addingFormRef.current.classList.add('was-validated');
            }
            const nameToAdd = (addingFormRef.current.elements.namedItem("nameField") as HTMLInputElement).value;

            try {

                if (nameToAdd.length === 0) {
                    setNameErrMsg("This field is required.");
                } else if (namesList.includes(nameToAdd.trim().toLowerCase())) {
                    setNameErrMsg("The company already exists.");
                } else {
                    const retailItem = {
                        name: (addingFormRef.current.elements.namedItem("nameField") as HTMLInputElement).value,
                        address: (addingFormRef.current.elements.namedItem("addrField") as HTMLInputElement).value,
                        phone: (addingFormRef.current.elements.namedItem("phoneField") as HTMLInputElement).value,
                        specialization: (addingFormRef.current.elements.namedItem("specField") as HTMLInputElement).value,
                        ownership: (addingFormRef.current.elements.namedItem("ownField") as HTMLInputElement).value,
                        workingHours: (addingFormRef.current.elements.namedItem("hoursField") as HTMLInputElement).value
                    }
                    const result = await addItemFunc(retailItem);
                    if (result === 200) {
                        resetAndCloseDialog();
                    }
                }
            } catch (err) {
                console.error("Error at doSaving(): ", err);
            }
        } else {
            console.error("Form reference is not valid!");
            return;
        }
    }

    function resetAndCloseDialog() {
        try {
            // Clear form
            addingFormRef.current?.reset();
            addingFormRef.current?.classList.remove('was-validated');
            setNameErrMsg("");
            setPhoneCurrValue("");

            // Romove focus before hiding
            if (document.activeElement && addingItemDialogRef.current?.contains(document.activeElement)) {
                (document.activeElement as HTMLElement).blur();
            }

            // Close modal dialog
            document.body.classList.remove('modal-open');
            const backdrops = document.querySelectorAll('.modal-backdrop');
            backdrops.forEach(b => b.remove());
            const modalInstance = Modal.getOrCreateInstance(addingItemDialogRef.current!);
            modalInstance?.hide();
        } catch (err) {
            console.error("Error at resetAndCloseDialog(): ", err);
        }
    }

    function openDialog() {
        const modalInstance = Modal.getOrCreateInstance(addingItemDialogRef.current!);
        modalInstance.show();
    }

    function validatePhone(e: React.ChangeEvent<HTMLInputElement>) {
        const input = e.target.value;
        if (!allowedPhoneChars.test(input)) return;
        setPhoneCurrValue(input);
    }

    return (
        <div className="d-flex flex-column ms-auto">
            <button type="button" className="btn btn-primary d-flex ms-auto" onClick={openDialog}>Add new retail outlet</button>

            <div className="modal fade" id="addItemModalDialog" tabIndex={-1} aria-labelledby="addItemModalLabel" aria-hidden="true" ref={addingItemDialogRef}>

                <div className="modal-dialog">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title" id="addItemModalLabel">Retail outlet description</h5>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            <form ref={addingFormRef} className="d-flex flex-column needs-validation" noValidate>

                                <div className="row mt-2 fw-bold">
                                    <label htmlFor="nameField" className="col col-form-label px-0 text-end">Company</label>
                                    <div className="col-8">
                                        <input type="text" className={`form-control ${nameErrMsg ? "is-invalid" : ""}`} id="nameField" name="nameField" placeholder="Some name..." autoComplete="off" required />
                                        <div className="invalid-feedback fw-normal">
                                            {nameErrMsg}
                                        </div>
                                    </div>
                                </div>

                                <div className="row mt-2 fw-bold">
                                    <label htmlFor="addrField" className="col col-form-label px-0 text-end">Address</label>
                                    <div className="col-8">
                                        <input type="text" className="form-control" id="addrField" name="addrField" placeholder="01010 Berlin, Hauptstraße 1" autoComplete="off" required />
                                        <div className="invalid-feedback fw-normal">
                                            This field is required.
                                        </div>
                                    </div>
                                </div>

                                <div className="row mt-2 fw-bold">
                                    <label htmlFor="phoneField" className="col col-form-label px-0 text-end">Phone</label>
                                    <div className="col-8">
                                        <input type="text" className="form-control" id="phoneField" name="phoneField" placeholder="+00 (000) 000-00-00" autoComplete="off" value={phoneCurrValue} onChange={validatePhone} required />
                                        <div className="invalid-feedback fw-normal">
                                            This field is required.
                                        </div>
                                    </div>
                                </div>

                                <div className="row mt-2 fw-bold">
                                    <label htmlFor="specField" className="col col-form-label px-0 text-end">Specialization</label>
                                    <div className="col-8">
                                        <input type="text" className="form-control" id="specField" name="specField" list="specializationOptions" placeholder="..." autoComplete="off" required />
                                        <datalist id="specializationOptions">
                                            {specializationList}
                                        </datalist>
                                        <div className="invalid-feedback fw-normal">
                                            This field is required.
                                        </div>
                                    </div>
                                </div>

                                <div className="row mt-2 fw-bold">
                                    <label htmlFor="ownField" className="col col-form-label px-0 text-end">Ownership</label>
                                    <div className="col-8">
                                        <input type="text" className="form-control" id="ownField" name="ownField" list="ownershipOptions" placeholder="..." autoComplete="off" required />
                                        <datalist id="ownershipOptions">
                                            {ownershipList}
                                        </datalist>
                                        <div className="invalid-feedback fw-normal">
                                            This field is required.
                                        </div>
                                    </div>
                                </div>

                                <div className="row mt-2 fw-bold">
                                    <label htmlFor="hoursField" className="col col-form-label px-0 text-end">Working Hours</label>
                                    <div className="col-8">
                                        <input type="text" className="form-control" id="hoursField" name="hoursField" placeholder="Mo.-Fr. 08:00-20:00"
                                        /*autoComplete="off"*/ />
                                    </div>
                                </div>
                            </form>
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>

                            <button type="button" className="btn btn-primary ms-3" onClick={doSaving}>Save new item</button>
                        </div>
                    </div>
                </div>
            </div >
        </div >
    );
}