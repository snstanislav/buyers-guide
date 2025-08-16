

export default function Menu() {

    return (

        <nav className="d-block  ms-auto navbar navbar-light bg-white">
            <div className="d-flex d-row justify-content-end container-fluid">


                <div className="collapse" id="navbarToggleExternalContent" data-bs-theme="light">
                    <div className="bg-white d-flex px-4 gap-4">
                            <a className="d-inline-block" href="#">Main page</a>
                            <a className="d-inline-block" href="#">About</a>
                    </div>
                </div>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarToggleExternalContent" aria-controls="navbarToggleExternalContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
            </div>
        </nav>
    );
}