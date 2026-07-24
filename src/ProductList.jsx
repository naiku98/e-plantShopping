import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "./CartSlice";

const ProductList = () => {
  const dispatch = useDispatch();

  const [addedToCart, setAddedToCart] = useState({});

  const plantsArray = [
    {
      category: "Indoor Plants",
      plants: [
        {
            name: "Snake Plant",
            image: "https://images.pexels.com/photos/2123482/pexels-photo-2123482.jpeg",
            description: "Easy care plant perfect for homes.",
            cost: 20
          },
        {
          name: "Peace Lily",
          image: "https://source.unsplash.com/400x400/?peace-lily",
          description: "Beautiful flowering indoor plant.",
          cost: 25,
        },
      ],
    },

    {
      category: "Aromatic Plants",
      plants: [
        {
          name: "Lavender",
          image: "https://source.unsplash.com/400x400/?lavender",
          description: "Aromatic plant with relaxing fragrance.",
          cost: 15,
        },
        {
          name: "Mint",
          image: "https://source.unsplash.com/400x400/?mint-plant",
          description: "Fresh herb plant for your home.",
          cost: 10,
        },
      ],
    },

    {
      category: "Medicinal Plants",
      plants: [
        {
            name: "Aloe Vera",
            image: "https://images.pexels.com/photos/4503273/pexels-photo-4503273.jpeg",
            description: "Useful plant with healing properties.",
            cost: 18
          },
          {
            name: "Neem Plant",
            image: "https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg",
            description: "Traditional medicinal plant.",
            cost: 30
          },
      ],
    },
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));

    setAddedToCart((previous) => ({
      ...previous,
      [plant.name]: true,
    }));
  };

  return (
    <div className="product-grid">
      {plantsArray.map((category, index) => (
        <div key={index}>
          <h1>{category.category}</h1>

          <div className="product-list">
            {category.plants.map((plant, plantIndex) => (
              <div className="product-card" key={plantIndex}>
                <img
                  src={plant.image}
                  alt={plant.name}
                  className="product-image"
                />

                <h2>{plant.name}</h2>

                <p>{plant.description}</p>

                <h3>${plant.cost}</h3>

                <button
                  disabled={addedToCart[plant.name]}
                  onClick={() => handleAddToCart(plant)}
                >
                  {addedToCart[plant.name]
                    ? "Added to Cart"
                    : "Add to Cart"}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;