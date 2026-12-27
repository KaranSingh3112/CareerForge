import { Link } from "react-router";

function LoginPage(){
    return(
        <main className="px-6 py-16 text-center">
            <h1 className="text-3xl font-bold">Log in</h1>
            <p className="mt-4 text-muted">The login form comes next.</p>
            <Link to="/register" className="mt-4 block text-accent">Create an account</Link>
            <Link to="/" className="mt-2 block text-accent">Back to home</Link>
        </main>
    )
}
export default LoginPage;