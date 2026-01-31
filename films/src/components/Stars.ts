import Star from "./Star";

type StarsProps = {
    count: number,
}

export default function Stars(props: StarsProps) {
    if(isNaN(props.count) || props.count < 1 || props.count > 5) {
        return <></>;
    }

    return (
        <ul className="card-body-stars">
            {[...Array(Math.floor(props.count))].map(() => (
                <li><Star /></li>
            ))}
        </ul>
    );
}