import RestaurantsContainer from "./components/RestaurantsContainer";
import AddRestaurant from "./components/AddRestaurant.jsx";
import { useState, useEffect } from "react";
import "./App.css";

//App is the root of our application and where we load in our components.
function App() {
  const [restaurantState, setRestaurants] = useState([]);
  useEffect(() => {
    fetchRestaurants();
  }, []);
  const fetchRestaurants = async () => {
    const res = await fetch(`http://localhost:3000/restaurants`);
    if (res.ok) {
      const data = await res.json();
      setRestaurants(data);
    } else {
      console.error("Error:", res.status);
    }
  };

  const updateRestaurants = async (restaurant) => {
    const res = await fetch("http://localhost:3000/restaurants", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(restaurant),
    });
    if (res.ok) {
      setRestaurants([...restaurantState, restaurant]);
    } else {
      console.error("Error:", res.status);
    }
  };

  return (
    <div className="App">
      <AddRestaurant updateRestaurants={updateRestaurants} />
      <RestaurantsContainer restaurants={restaurantState} />
    </div>
  );
}

export default App;
