import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import {openAddUserForm} from '../store/userSlice'

export default function Navbar() {
    const dispatch = useDispatch();
  return (
    <div>
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
            <div className="container-fluid">
                <Link className="navbar-brand" to={"/"}>
                    Full Stack Curd Application
                </Link>
                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarSupportedContent" 
                    aria-controls="navbarSupportedContent" 
                    aria-expanded="false" 
                    aria-label="Toggle navigation"
                    hidden
                    >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <Link className="btn btn-outline-light" to="/adduser" onClick={() => dispatch((openAddUserForm()))}>Add User</Link>
            </div>
        </nav>
    </div>
  )
}
