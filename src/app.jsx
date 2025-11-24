import { useState } from "react";
import Header from "./components/Header";
import WishlistForm from "./components/WishlistForm";
import WishlistList from "./components/WishlistList";

export default function App() {
  const [wishlist, setWishlist] = useState([]);

  const addItem = (item) => {
    setWishlist([...wishlist, item]);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-5 bg-white shadow-lg rounded-xl">
      <Header />
      <WishlistForm onAddItem={addItem} />
      <WishlistList items={wishlist} />
    </div>
  );
}
