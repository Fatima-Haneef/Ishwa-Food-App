
import './App.css';
import Home from './components/screens/Home.js';

import{
  BrowserRouter as Router,
  Routes,
  Route
}    from "react-router-dom"
import Login from './components/screens/Login.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-dark-5/dist/css/bootstrap-dark.min.css';
import Signup from './components/screens/Signup.js'
import DisplayData from './components/DisplayData.js';





function App() {
  return (
    <Router>
    <div> 
      <Routes>
       <Route exact path='/' element={<Home/>} />
        <Route exact path='/login' element={<Login/>} />
         <Route exact path='/signup' element={<Signup/>} />
          <Route exact path='/food' element={<DisplayData/>} />
       
    


      </Routes>
       </div>
     
    </Router>
   
  );
}

export default App;
