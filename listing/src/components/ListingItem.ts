import { ListingData } from "../types/ListingData";

export default function ListingItem({ item }: { item: ListingData }) {
    let price = item.price;
    if(item.currency_code == "USD") {
        price = `$${price}`;
    } else if(item.currency_code == "EUR") {
        price = `€${price}`;
    } else {
        price = `${price} ${item.currency_code}`;
    }

    let level;
    if(item.quantity <= 10) {
        level = "low";
    } else if(item.quantity <= 20) {
        level = "medium";
    } else {
        level = "high";
    }

    return (
        <div className="item">
            <div className="item-image">
                <a href={item.url}>
                    <img src={item.MainImage.url_570xN} />
                </a>
            </div>

            <div className="item-details">
                <p className="item-title">{item.title.length > 50 ? item.title.slice(0, 50) + "..." : item.title}</p>
                <p className="price">{price}</p>
                <p className={`item-quantity level-${level}`}>{item.quantity} left</p>
            </div>
        </div>
    );
}