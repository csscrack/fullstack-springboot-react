import React, {useEffect} from 'react'
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {getUsers, deleteUser} from '../store/userSlice'

export default function Home() {
    const {data: users, status} = useSelector(state=> state.users);
    const dispatch = useDispatch();
    const {id} = useParams();

    useEffect(() => {
        // loadUsers();
        dispatch(getUsers());
    }, []);

    if(status === 'loading'){
        return <p>loading...</p>
    }
    if(status === 'error'){
        return <p>Something went wrong! Try again later</p>
    }

    const removeUser = async (id) =>{
        dispatch(deleteUser(id));
    }

  return (
    <div className='container'>
        <div className='py-4'>
            <table className="table border shadow">
                <thead>
                    <tr>
                        <th scope="col">Id</th>
                        <th scope="col">Name</th>
                        <th scope="col">Username</th>
                        <th scope="col">Email</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                       users.length > 0 && (users.map((user, index)=>(
                            <tr key={index}>
                                <th scope="row">{index+1}</th>
                                <td key={user.id}>{user.name}</td>
                                <td>{user.username}</td>
                                <td>{user.email}</td>
                                <td>
                                    <Link 
                                        className='btn btn-primary mx-2'
                                        to={`/viewuser/${user.id}`}
                                    > 
                                        View
                                    </Link>
                                    <Link 
                                        className='btn btn-outline-primary mx-2'
                                        to={`/edituser/${user.id}`}
                                    >
                                     Edit
                                    </Link>
                                    <button className='btn btn-danger mx-2' onClick={()=>removeUser(user.id)}>Delete</button>
                                </td>
                            </tr>
                       )))
                    }
                </tbody>
            </table>
        </div>
    </div>
  )
}
