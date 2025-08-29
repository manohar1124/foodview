// RestaurantMenu.js
import { useState, useEffect } from "react";

const RestaurantMenu = ({ menuItems }) => (
    <div className="restaurant-menu">
        <h3>Menu</h3>
        <ul>
            {menuItems.map((item, idx) => (
                <li key={idx}>
                    {item.name} - ₹{item.price}
                </li>
            ))}
        </ul>
    </div>
);

export { RestaurantMenu };

// import  { useState, useEffect } from "react";


// const RestaurantMenu = ({ menuItems }) => (
//     <div className="restaurant-menu">
//         <h3>Menu</h3>
//         <ul>
//             {menuItems.map((item, idx) => (
//                 <li key={idx}>
//                     {item.name} - ₹{item.price}
//                 </li>
//             ))}
//         </ul>
//     </div>
// );

// const restaurantsData = [
//     {
//         id: 1,
//         resName: "Spicy Villa",
//         cuisine: "Indian, Chinese",
//         rating: 4.5,
//         price: 350,
//         imageUrl: "https://via.placeholder.com/150",
//         menuItems: [
//             { name: "Paneer Butter Masala", price: 180 },
//             { name: "Veg Fried Rice", price: 120 },
//             { name: "Chicken Curry", price: 220 }
//         ]
//     },
//     {
//         id: 2,
//         resName: "Pizza Palace",
//         cuisine: "Italian, Fast Food",
//         rating: 4.2,
//         price: 400,
//         imageUrl: "https://via.placeholder.com/150",
//         menuItems: [
//             { name: "Margherita Pizza", price: 250 },
//             { name: "Garlic Bread", price: 90 },
//             { name: "Pasta Alfredo", price: 180 }
//         ]
//     },
//     {
//         id: 3,
//         resName: "Sushi World",
//         cuisine: "Japanese",
//         rating: 4.7,
//         price: 600,
//         imageUrl: "https://via.placeholder.com/150",
//         menuItems: [
//             { name: "Salmon Sushi", price: 320 },
//             { name: "Veg Maki Roll", price: 200 },
//             { name: "Miso Soup", price: 80 }
//         ]
//     }
// ];

// const RestaurantCard = () => {
//     const [showMenu, setShowMenu] = useState(restaurantsData);

//     useEffect(() => {
//         console.log("useEffect called");
//     }, []);

//     return (
//         <div className="restaurant-card">
//             {showMenu.map((res, index) => (
//                 <div key={res.id} className="restaurant-info">
//                     <img src={res.imageUrl} alt={res.resName} />
//                     <h2>{res.resName}</h2>
//                     <p>ID: {res.id}</p>
//                     <p>{res.cuisine}</p>
//                     <p>Rating: {res.rating}</p>
//                     <p>Avg Price: ₹{res.price}</p>
//                     <RestaurantMenu menuItems={res.menuItems} />
//                 </div>
//             ))}
//         </div>
//     );
// };


// export {RestaurantMenu, restaurantsData, RestaurantCard};