import './App.css'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import Navbar from './layout/Navbar'
import Home from './pages/Home'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import AddUser from './users/AddUser';
import EditUser from './users/EditUser';
import ViewUser from './users/ViewUser';
import { Provider } from 'react-redux';
import store from './store/store';


function App() {

  return (
    <>
    <Provider store={store}>
      <Router>
        <Navbar />
        <Routes>
          <Route exact path='/' element={<Home/>} />
          <Route exact path='/adduser' element={<AddUser />}/>
          <Route exact path='/edituser/:id' element={<EditUser />}/>
          <Route exact path='/viewuser/:id' element={<ViewUser />} />
        </Routes>
      </Router>
      </Provider>
    </>
  )
}

export default App
