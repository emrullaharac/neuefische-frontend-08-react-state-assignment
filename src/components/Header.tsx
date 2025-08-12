import {useNavigate} from "react-router-dom";

export default function Header() {
    const nav = useNavigate();

    function navHome() {
        nav("/");
    }

    function navCharacters() {
        nav("/characters");
    }

    return(
        <header>
            <h1>Rick & Morty</h1>
            <nav>
                <button onClick={navHome}>Startseite</button>
                <button onClick={navCharacters}>Characteren</button>
            </nav>
        </header>
    )
}