import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useSelector } from "react-redux";

import ProductList from "./ProductList";
import CartItem from "./CartItem";
import AboutUs from "./AboutUs";

import "./App.css";


function Navbar(){

  const cartItems = useSelector(
    (state)=> state.cart.items
  );


  const totalQuantity = cartItems.reduce(
    (total,item)=> total + item.quantity,
    0
  );


  return (

    <nav className="navbar">

      <Link to="/">
        Paradise Nursery
      </Link>


      <Link to="/plants">
        Plants
      </Link>


      <Link to="/cart">
        🛒 Cart ({totalQuantity})
      </Link>


    </nav>

  );

}



function Home(){

  return (

    <div className="landing-page">

      <div className="overlay">

        <h1>
          Paradise Nursery
        </h1>


        <AboutUs />


        <Link to="/plants">

          <button className="get-started">
            Get Started
          </button>

        </Link>


      </div>

    </div>

  );

}



function App(){


return (

<BrowserRouter>


<Navbar />


<Routes>


<Route 
path="/"
element={<Home />}
/>


<Route 
path="/plants"
element={<ProductList />}
/>


<Route 
path="/cart"
element={<CartItem />}
/>


</Routes>


</BrowserRouter>


);


}


export default App;