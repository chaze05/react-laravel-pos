import DashboardLayout from "../layouts/DashboardLayout";
import ProductCard from "../components/pos/ProductCard";
import CartItem from "../components/pos/CartItem";
import { useCartStore } from "../store/cartStore";
import { useState } from "react";

export default function POS() {
  const cart = useCartStore((state) => state.cart);
  const [search,setSearch] = useState('');
  const clearCart = useCartStore((state) => state.clearCart);

  const products = [
    { id: 1, name: "Coke", price: 20 },
    { id: 2, name: "Pepsi", price: 18 },
    { id: 3, name: "Chips", price: 15 },
    { id: 4, name: "Water", price: 10 },
    { id: 5, name: "Coke", price: 20 },
    { id: 6, name: "Pepsi", price: 18 },
    { id: 7, name: "Chips", price: 15 },
    { id: 8, name: "Water", price: 10 },
    { id: 9, name: "Coke", price: 20 },
    { id: 10, name: "Pepsi", price: 18 },
    { id: 11, name: "Chips", price: 15 },
    { id: 12, name: "Water", price: 10 },
    { id: 13, name: "Coke", price: 20 },
    { id: 14, name: "Pepsi", price: 18 },
    { id: 15, name: "Chips", price: 15 },
    { id: 16, name: "Water", price: 10 },
  ];

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );



  return (
    <DashboardLayout>
      <div className="grid grid-cols-3 gap-4 h-full">
        
        {/* PRODUCTS */}
        <div className="col-span-2 grid lg:grid-cols-3 sm:grid-cols-2 gap-4 overflow-y-auto pr-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {/* CART */}
        <div className="bg-white p-4 pr-0 rounded-xl shadow flex flex-col">
          <h2 className="text-lg font-bold mb-4 text-black">Cart</h2>

          <div className="flex-1 overflow-y-auto max-h-[565px] pr-4">
            {cart.length === 0 && (
              <p className="text-gray-400 text-center">No items</p>
            )}

            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* TOTAL */}
          <div className="border-t pt-4 mt-4">
            <p className="text-lg font-bold">
              Total: ₱{total}
            </p>

            <button className="w-full mt-3 bg-green-600 text-white py-2 rounded">
              Checkout
            </button>

            <button
              onClick={clearCart}
              className="w-full mt-2 bg-gray-200 py-2 rounded"
            >
              Clear
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}