import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUserById, updateUser } from '../store/userSlice';

export default function EditUser() {
    const dispatch = useDispatch();
    const {selectedUser, loading} = useSelector(state=> state.users);
    let navigate = useNavigate();
    const {id} = useParams();
    const [user, setUser] = useState({
        name : "",
        username: "",
        email: ""
    });

    const {name, username, email} = user;

    const onInputChangeHandler = (e)=>{
        setUser({
            ...user,
            [e.target.name] : e.target.value
        })
    };

    //load user
    useEffect(()=>{
        // loadUser();
        dispatch(fetchUserById(id));
    },[id, dispatch]);

    // prefill form
    useEffect(()=>{
        if(selectedUser){
            setUser(selectedUser);
        }
    },[selectedUser]);

    // const loadUser = async ()=>{
    //     const result = await axios.get(`http://localhost:8080/user/${id}`);
    //     setUser(result.data);
    // }

    // submit updated user
    const onSubmitHandler = async (e) =>{
        e.preventDefault();
        // await axios.put(`http://localhost:8080/user/${id}`, user);
        dispatch(updateUser({
            id, 
            user,
        }))
        .unwrap()
        .then(()=> navigate("/"))
        .catch((err)=> console.error(err));
    };
    
    if(loading) return <p>Loading...</p>

  return (
    <div className='container'>
        <div className='row'>
            <div className='col-md-6 offset-md-3 border rounded p-4 mt-2 shadow'>
                <h2 className='text-center m-4'>Register User</h2>
                <form onSubmit={onSubmitHandler}>
                    <div className='mb-3'>
                        <label htmlFor='Name' className='fprm-label'>Name</label>
                        <input 
                            type='text' 
                            className='form-control' 
                            placeholder='Enter your name'
                            name='name'
                            value={name}
                            onChange={onInputChangeHandler}
                        />
                    </div>
                    <div className='mb-3'>
                        <label htmlFor='Name' className='fprm-label'>Username</label>
                        <input 
                            type='text' 
                            className='form-control' 
                            placeholder='Enter your username'
                            name='username'
                            value={username}
                            onChange={onInputChangeHandler}
                        />
                    </div>
                    <div className='mb-3'>
                        <label htmlFor='Name' className='fprm-label'>Email</label>
                        <input 
                            type='text' 
                            className='form-control' 
                            placeholder='Enter your Email'
                            name='email'
                            value={email}
                            onChange={onInputChangeHandler}
                        />
                    </div>
                    <button type='submit' className='btn btn-outline-primary'>
                        Submit
                    </button>
                    <button type='submit' className='btn btn-outline-danger mx-2'>
                        Cancel
                    </button>
                </form>
            </div>
        </div>
    </div>
  )
}
