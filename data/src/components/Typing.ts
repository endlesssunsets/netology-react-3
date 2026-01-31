import type { TextMessage } from "../types/Message";

export default function Typing({ from, message }: { from: { name: string }, message: TextMessage }) {
    return (
        <li>
            <div className="message-data">
                <span className="message-data-name"><i className="fa fa-circle online"></i> {from.name}</span>
                <span className="message-data-time">{message.time}</span>
            </div>
            <div>
                <i className="fa fa-circle online" style={{backgroundColor: "#86BB71"}}></i>
                <i className="fa fa-circle online" style={{backgroundColor: "#b6d6a9"}}></i>
                <i className="fa fa-circle online" style={{backgroundColor: "#d3e6cb"}}></i>
            </div>
        </li>
    );
}