import {Character} from "../types/RickAndMortyCharacter.ts";
import CharacterCard from "./CharacterCard.tsx";
import "./CharacterGallery.css";

type CharacterGalleryProps = {
    characters: Character[];
    setSearchText: (query:string) => void;
}
export default function CharacterGallery(props: Readonly<CharacterGalleryProps>) {
    const cards = props.characters.map((character) => <CharacterCard key={character.name} character={character}/>);



    return (
        <div className="character-gallery">
            <input
                type="text"
                placeholder="Search for a character"
                onChange={(e) => props.setSearchText(e.target.value)}
            />
            {cards.length <= 0 ? <p>No characters found</p> : cards}
        </div>
    );
}
