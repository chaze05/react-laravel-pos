import { useCartStore } from "../../store/cartStore";

export default function CartItem({ item }: any) {
  const increase = useCartStore((s) => s.increaseQty);
  const decrease = useCartStore((s) => s.decreaseQty);
  const remove = useCartStore((s) => s.removeFromCart);

  return (
    <div className="flex justify-between items-center border-b py-2 h-20">
      <div>
        <p className="font-medium">{item.name}</p>
        <p className="text-sm text-gray-500">
          ₱{item.price} x {item.quantity}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={() => decrease(item.id)}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => increase(item.id)}>+</button>

        <button
          onClick={() => remove(item.id)}
          className="text-red-500 ml-2"
        >
          ✕
        </button>
      </div>
    </div>
  );
}