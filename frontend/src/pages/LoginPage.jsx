import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api.js";

function LoginPage() {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const navigate = useNavigate();

    async function handleForm(event) {
        event.preventDefault();
        setErrorMessage("");

        try {
            const response = await api.post("/login", { userName, password });
            localStorage.setItem("jwtToken", response.data);
            navigate("/");
        } catch (error) {
            const message = error.response?.data;
            setErrorMessage(
                typeof message === "string"
                    ? message
                    : "Impossible de se connecter. Vérifiez le serveur et réessayez."
            );
        }
    }

    return (
        <>
            <form onSubmit={handleForm}>
                <label htmlFor="userName">Nom d'utilisateur :</label>
                <input
                    id="userName"
                    type="text"
                    value={userName}
                    onChange={event => setUserName(event.target.value)}
                    required
                />
                <br />
                <label htmlFor="password">Mot de passe :</label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                    required
                />
                <input type="submit" value="Se connecter" />
                {errorMessage && <p role="alert">{errorMessage}</p>}
            </form>
            <Link to="/">Page d'accueil</Link>
        </>
    );
}

export default LoginPage;
