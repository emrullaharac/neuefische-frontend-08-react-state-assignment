import './App.css'
import CharacterGallery from "./components/CharacterGallery.tsx";
import {useState} from "react";
import {characters} from "./Characters.ts";
import {Route, Routes} from "react-router-dom";
import Home from "./pages/Home.tsx";
import Header from "./components/Header.tsx";
import CharacterDetailsPage from "./pages/CharacterDetailsPage.tsx";

export default function App() {
    const [searchText, setSearchText] = useState("");

    const filteredCharacters = characters
        .filter((character) => character.name.toLowerCase().includes(searchText.toLowerCase()));

    return (
        <>
            <Header/>
            <Routes>
                <Route path="/" element={<Home name="Rick"/>}/>
                <Route
                    path="/characters"
                    element={
                        <CharacterGallery
                            characters={filteredCharacters}
                            setSearchText={(q) => setSearchText(q)}
                        />
                    }
                />
                <Route path={"/characters/:id"} element={<CharacterDetailsPage/>}/>
            </Routes>
        </>
    );
}
