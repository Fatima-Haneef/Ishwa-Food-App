import './App.css';
import Home from './components/screens/Home.js';
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";
import Login from './components/screens/Login.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-dark-5/dist/css/bootstrap-dark.min.css';
import Signup from './components/screens/Signup.js';
import DisplayData from './components/DisplayData.js';
import Cart from './components/screens/Cart.js';
import MyOrders from './components/screens/MyOrders.js';
import Privacy from './components/screens/Privacy.js';
import Terms from './components/screens/Terms.js';

function App() {
  return (
    <Router>
      <div>
        <Routes>
          <Route exact path='/' element={<Home/>} />
          <Route exact path='/login' element={<Login/>} />
          <Route exact path='/signup' element={<Signup/>} />
          <Route exact path='/food' element={<DisplayData/>} />
          <Route exact path='/cart' element={<Cart/>} />
          <Route exact path='/myorders' element={<MyOrders/>} />
          <Route exact path='/privacy' element={<Privacy/>} />
          <Route exact path='/terms' element={<Terms/>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
