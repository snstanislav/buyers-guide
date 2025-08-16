
export default function SearcField({ value, placeholderMsg, changeFieldFunc }: { changeFieldFunc: any, value: string, placeholderMsg: string }) {

    return (<div>
        <input className="form-control" style={{fontSize: '10pt'}} type="text" aria-label="default input example" value={value} placeholder={placeholderMsg} onChange={changeFieldFunc} />
        </div>
    );
}