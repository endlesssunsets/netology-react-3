import Stars from "./Stars";

export type CardProps = {
    movie_name: string,
    stars: number,
}

export default function Card(props: CardProps) {
    return (
        <div className="card">
            <span>{props.movie_name}</span>
            <Stars count={props.stars} />
        </div>
    );
}