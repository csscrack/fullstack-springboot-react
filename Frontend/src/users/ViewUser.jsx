import React, { useEffect} from 'react'
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUserById } from '../store/userSlice';

export default function ViewUser() {
  const dispatch = useDispatch();
  const { selectedUser, loading } = useSelector((state) => state.users);
  const {id} = useParams();

  // const [user, setUser] = useState({
  //   name:"",
  //   username:"",
  //   email:""
  // });

  useEffect(()=>{
    loadUser();
  }, [id, dispatch]);


  const loadUser = async () =>{
    // const result = await axios.get(`http://localhost:8080/user/${id}`);
    // setUser(result.data);
    dispatch(fetchUserById(id)); 
  };

  if (loading) return <p>Loading...</p>;
  if (!selectedUser) return null;

  return (
    <div className='container'>
      <div className='row'>
        <div className='col-md-6 offset-md-3 border rounded p-4 mt-2 shadow'>
          <h2 className='text-center m-4'>User Details</h2>

          <div className='card'>
            <div className='card-header'>
              Details of user id : {selectedUser.id}
              <ul className='list-group list-group-flush'>
                <li className='list-group-item'>
                  <strong>Name:</strong>
                  {selectedUser.name}
                </li>
                <li className='list-group-item'>
                  <strong>Username:</strong>
                  {selectedUser.username}
                </li>
                <li className='list-group-item'>
                  <strong>Email:</strong>
                  {selectedUser.email}
                </li>
              </ul>
            </div>
          </div>
          <Link className='btn btn-primary my-2' to={"/"}>Back to Home</Link>
        </div>
      </div>
    </div>   
  )
}
