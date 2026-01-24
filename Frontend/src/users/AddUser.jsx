import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {addUser, closeAddUserForm } from '../store/userSlice'

export default function AddUser() {
    let navigate = useNavigate();
    const dispatch = useDispatch();
    const {isFormOpen, loading, error} = useSelector(state => state.users);
    const [user, setUser] = useState({
        name : "",
        username: "",
        email: ""
    });

    if(!isFormOpen) return null;
    const {name, username, email} = user;

    const onInputChangeHandler = (e)=>{
        setUser({
            ...user,
            [e.target.name] : e.target.value
        })
    };

    const handleSubmit  = (e) =>{
        e.preventDefault();
        // await axios.post("http://localhost:8080/user", user);
        dispatch(addUser(user));
        navigate("/");
    };

    const handleCancel = () =>{
        dispatch(closeAddUserForm());
        navigate("/");
    };

  return (
    <div className='container'>
        <div className='row'>
            <div className='col-md-6 offset-md-3 border rounded p-4 mt-2 shadow'>
                <h2 className='text-center m-4'>Register User</h2>
                <form onSubmit={handleSubmit}>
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
                    <button type='submit' className='btn btn-outline-danger mx-2' onClick={handleCancel}>
                        Cancel
                    </button>

                    {error && <p className='text-danger'>{error}</p>}
                </form>
            </div>
        </div>
    </div>
  )
}
