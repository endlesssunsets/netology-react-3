import { ListingData } from "../types/ListingData";
import ListingItem from "./ListingItem";

type ListingProps = {
    items: Array<ListingData>
}

export default function Listing({ items }: ListingProps) {
    return (
        <div className="item-list">
            {items.filter((item) => item.state == "active").map((item) => (
                <ListingItem key={item.listing_id} item={item} />
            ))}
        </div>
    );
}

Listing.defaultParams = {
    items: []
}