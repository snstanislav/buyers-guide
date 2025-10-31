/**
 * @fileoverview Search field component for filtering data
 * @author Stanislav Snisar
 * @version 1.0.0
 * @created 08.2024
 * @module components/SearchField
 * 
 * @component SearchField
 * @description A reusable input field component for search functionality
 * 
 * @param {Object} props - Component props
 * @param {string} props.value - Current value of the search field
 * @param {string} props.placeholderMsg - Placeholder text to display when empty
 * @param {Function} props.changeFieldFunc - Callback function triggered on input change
 * 
 * @example
 * // Usage
 * <SearchField 
 *   value="search text"
 *   placeholderMsg="Enter search term..."
 *   changeFieldFunc={(e) => handleChange(e)}
 * />
 * 
 * @returns {JSX.Element} A styled search input field
 */

export default function SearcField({ value, placeholderMsg, changeFieldFunc }: { changeFieldFunc: any, value: string, placeholderMsg: string }) {

    return (<div>
        <input className="form-control" style={{fontSize: '10pt'}} type="text" aria-label="default input example" value={value} placeholder={placeholderMsg} onChange={changeFieldFunc} />
        </div>
    );
}