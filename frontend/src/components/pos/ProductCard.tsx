import { useCartStore } from "../../store/cartStore";

export default function ProductCard({ product }: any) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div
      onClick={() => addToCart(product)}
      className="bg-white p-4 rounded-xl shadow hover:shadow-lg cursor-pointer transition min-w-[200px] w-full h-[200px]"
    >
      <h3 className="font-semibold">{product.name}</h3>
      <p className="text-gray-500 text-sm">₱{product.price}</p>
    </div>
  );
}