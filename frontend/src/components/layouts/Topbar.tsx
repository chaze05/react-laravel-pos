import { useAuthStore } from "../../store/authStore";

export default function Topbar() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  return (
    <div className="flex justify-between items-center bg-white px-6 py-4 shadow">
      <h2 className="text-lg font-semibold">
        Welcome, {user?.name}
      </h2>

      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-500 capitalize">
          {user?.role}
        </span>

        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}