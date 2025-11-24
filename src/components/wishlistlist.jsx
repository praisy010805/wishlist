export default function WishlistList({ items }) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-3">Daftar Wishlist</h2>

      {items.length === 0 ? (
        <p className="text-gray-500 text-sm">Belum ada item wishlist.</p>
      ) : (
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li
              key={index}
              className="p-3 bg-gray-100 border rounded-lg shadow-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
