

const RestaurantCard = ({ resName, cuisine, rating, imageUrl, price }) => {
    return (
        <div className="res-card" style={{ backgroundColor: "#f0f0f0", padding: "10px", margin: "10px", borderRadius: "8px" }}>
            <img
                className="res-logo"
                alt="res-logo"
                src={imageUrl}
                style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "6px" }}
            />
            <h3>{resName}</h3>
            <h5>{cuisine}</h5>
            <h5>{rating} stars</h5>
            <h5>₹{price} for two</h5>
            <h5>38 min</h5>
        </div>
    );
};
export default RestaurantCard ;
