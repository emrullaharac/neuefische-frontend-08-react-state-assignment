import {useParams} from "react-router-dom";
import {Character} from "../types/RickAndMortyCharacter.ts";
import {characters} from "../Characters.ts";
import CharacterCard from "../components/CharacterCard.tsx";

export default function CharacterDetailsPage() {
    const params = useParams();
    const id = params.id;

    const character: Character = characters.find(c => c.id == id);

    if (!character) {
        return <p>Character not found</p>
    }

    return(
        <CharacterCard character={character}/>
    )
}