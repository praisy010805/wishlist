import { useState } from "react";

export default function WishlistForm({ onAddItem }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    onAddItem(input);
    setInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-5">
      <input
        type="text"
        className="flex-1 border border-gray-300 p-2 rounded-lg"
        placeholder="Tambah barang impian..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        type="submit"
        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 rounded-lg"
      >
        Add
      </button>
    </form>
  );
}
