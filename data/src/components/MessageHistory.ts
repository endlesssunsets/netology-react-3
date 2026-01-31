import type { TextMessage } from "../types/Message";
import Message from "./Message";
import Response from "./Response";
import Typing from "./Typing";

export default function MessageHistory({ list }: { list: TextMessage[] }) {
    if(list.length == 0) {
        return <></>;
    }

    return (
        <ul style={{listStyle: "none"}}>
            {list.map((message) => {
                switch(message.type) {
                    case "message":
                        return <Message from={message.from} message={message} />;
                    case "response":
                        return <Response from={message.from} message={message} />;
                    case "typing":
                        return <Typing from={message.from} message={message} />;
                }
            })}
        </ul>
    );
}