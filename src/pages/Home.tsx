export type HomeProps = {
    name: string
}

export default function Home(props: Readonly<HomeProps>) {
    return (
        <>
            <h1>Willkommen zurück, {props.name}</h1>
        </>
    )
}