import { useState } from "react";
import { useAuth } from "../context/AuthContext.js";
import { logoutUser } from "../services/authService.js";

function DashboardPage() {
  const { user, setUser } = useAuth();
  const [error, setError] = useState("");

  async function handleLogout() {
    try {
      await logoutUser();
      setUser(null);
    } catch {
      setError("Logout failed. Please try again.");
    }
  }

  return (
    <main className="px-6 py-16 text-center">
      <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
      <p className="mt-3 text-muted">{user.email}</p>
      <button onClick={handleLogout} className="mt-6 rounded-lg bg-accent px-6 py-3 text-white">
        Log out
      </button>
      {error && <p role="alert" className="mt-4 text-accent">{error}</p>}
    </main>
  );
}

export default DashboardPage;