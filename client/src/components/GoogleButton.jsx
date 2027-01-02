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
      buttonRef.current.replaceChildren();
      const width = Math.min(buttonRef.current.parentElement.offsetWidth, 400);

      window.google.accounts.id.renderButton(buttonRef.current, {
        theme: "outline",
        size: "large",
        width,
      });
    }

    function initializeButton() {
      window.google.accounts.id.initialize({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        callback: handleCredential,
      });
      drawButton();
    }

    const buttonObserver = new ResizeObserver(() => {
      if (window.google?.accounts) drawButton();
    });
    buttonObserver.observe(buttonRef.current.parentElement);

    let script = document.querySelector(`script[src="${SCRIPT_URL}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = SCRIPT_URL;
      script.async = true;
      document.head.appendChild(script);
    }

    if (window.google?.accounts) initializeButton();
    else script.addEventListener("load", initializeButton);

    return () => {
      script.removeEventListener("load", initializeButton);
      buttonObserver.disconnect();
    };
  }, [navigate, setUser]);

  return (
    <div className="mt-4">
      <div className="flex min-h-12 w-full justify-center">
        <div ref={buttonRef} />
      </div>
      {error && <p role="alert" className="mt-2 text-accent">{error}</p>}
    </div>
  );
}

export default GoogleButton;