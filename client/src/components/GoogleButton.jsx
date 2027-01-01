import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.js";
import { loginWithGoogle } from "../services/authService.js";

const SCRIPT_URL = "https://accounts.google.com/gsi/client";

function GoogleButton() {
  const buttonRef = useRef(null);
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [error, setError] = useState("");

  useEffect(() => {
    async function handleCredential({ credential }) {
      try {
        const { data } = await loginWithGoogle(credential);
        setUser(data.user);
        navigate("/dashboard");
      } catch (err) {
        setError(err.response?.data?.message ?? "Google sign-in failed.");
      }
    }

    function drawButton() {
      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: handleCredential,
      });
      window.google.accounts.id.renderButton(buttonRef.current, {
        theme: "outline",
        size: "large",
        width: 260,
      });
    }

    let script = document.querySelector(`script[src="${SCRIPT_URL}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT_URL;
      script.async = true;
      document.head.appendChild(script);
    }

    if (window.google?.accounts) drawButton();
    else script.addEventListener("load", drawButton);

    return () => script.removeEventListener("load", drawButton);
  }, [navigate, setUser]);

  return (
    <div className="mt-4">
      <div ref={buttonRef} className="flex justify-center" />
      {error && <p role="alert" className="mt-2 text-accent">{error}</p>}
    </div>
  );
}

export default GoogleButton;