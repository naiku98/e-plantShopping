import { useSelector, useDispatch } from "react-redux";
import { updateQuantity, removeItem } from "./CartSlice";


const CartItem = () => {

  const cart = useSelector((state) => state.cart.items);

  const dispatch = useDispatch();


  const calculateTotalAmount = () => {

    let total = 0;

    cart.forEach((item) => {
      total += item.cost * item.quantity;
    });

    return total;

  };


  const handleIncrement = (item) => {

    dispatch(
      updateQuantity({
        name: item.name,
        quantity: item.quantity + 1
      })
    );

  };


  const handleDecrement = (item) => {

    if (item.quantity > 1) {

      dispatch(
        updateQuantity({
          name: item.name,
          quantity: item.quantity - 1
        })
      );

    } else {

      dispatch(removeItem(item.name));

    }

  };


  const handleRemove = (item) => {

    dispatch(removeItem(item.name));

  };


  const handleCheckoutShopping = () => {

    alert("Checkout functionality coming soon");

  };


  return (

    <div className="cart-page">

      <h1>Shopping Cart</h1>


      <h2>
        Total Plants: {
          cart.reduce(
            (total,item)=> total + item.quantity,
            0
          )
        }
      </h2>


      <h2>
        Total Cost: ${calculateTotalAmount()}
      </h2>



      {
        cart.length === 0 ?

        <h3>Your cart is empty</h3>


        :

        cart.map((item,index)=>(

          <div className="cart-card" key={index}>


            <img 
              src={item.image}
              alt={item.name}
              className="cart-image"
            />


            <div>

              <h2>{item.name}</h2>

              <p>
                Unit Price: ${item.cost}
              </p>


              <p>
                Total: ${item.cost * item.quantity}
              </p>



              <button
                onClick={()=>handleDecrement(item)}
              >
                -
              </button>


              <span>
                {item.quantity}
              </span>


              <button
                onClick={()=>handleIncrement(item)}
              >
                +
              </button>



              <button
                onClick={()=>handleRemove(item)}
              >
                Delete
              </button>


            </div>


          </div>

        ))

      }



      <button
        onClick={() => window.location.href="/plants"}
      >
        Continue Shopping
      </button>



      <button
        onClick={handleCheckoutShopping}
      >
        Checkout
      </button>



    </div>

  );

};


export default CartItem;