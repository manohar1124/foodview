// Restaurantpage.js
import { useParams } from 'react-router-dom';
import { RestaurantMenu } from './RestaurantMenu';

const restaurantListJS = [
    {
        resName: "Meghana Foods",
        cuisine: "Biryani, North Indian, Asian",
        rating: "4.5",
        price: 600,
        imageUrl: "https://madhurasrecipe.com/wp-content/uploads/2022/12/Chicken-Biryani-Featured.jpg",
        menu: [
            { name: "Chicken Biryani", price: 280 },
            { name: "Mutton Biryani", price: 340 },
            { name: "Paneer Butter Masala", price: 220 },
            { name: "Butter Naan", price: 40 }
        ]
    },
    {
        resName: "KFC",
        cuisine: "Burger, Fast Food",
        rating: "4.0",
        price: 450,
        imageUrl: "https://tse2.mm.bing.net/th?id=OIP.gQ5XM7L15kRHDY9AeBtwzwHaFj&pid=Api&P=0&h=180",
        menu: [
            { name: "Zinger Burger", price: 160 },
            { name: "Popcorn Chicken", price: 190 },
            { name: "French Fries", price: 100 },
            { name: "Pepsi", price: 50 }
        ]
    },
    {
        resName: "Domino's Pizza",
        cuisine: "Pizza, Italian, Fast Food",
        rating: "4.0",
        price: 500,
        imageUrl: "https://tse1.mm.bing.net/th?id=OIP.vUyV0eucBiddwc4K42TvdgHaE8&pid=Api&P=0&h=180",
        menu: [
            { name: "Margherita Pizza", price: 250 },
            { name: "Veg Extravaganza", price: 380 },
            { name: "Garlic Breadsticks", price: 120 },
            { name: "Choco Lava Cake", price: 90 }
        ]
    },
    {
        resName: "Empire Restaurant",
        cuisine: "South Indian, Biryani, Tandoori",
        rating: "4.3",
        price: 550,
        imageUrl: "https://i.pinimg.com/originals/f1/1a/7d/f11a7dd02df6a79590d8cd08934f24d8.jpg",
        menu: [
            { name: "Chicken 65", price: 260 },
            { name: "Empire Special Biryani", price: 300 },
            { name: "Tandoori Chicken", price: 320 },
            { name: "Ghee Rice", price: 100 }
        ]
    },
    {
        resName: "Truffles",
        cuisine: "American, Desserts, Cafe",
        rating: "4.6",
        price: 700,
        imageUrl: "https://static.vecteezy.com/system/resources/previews/029/181/416/non_2x/cup-of-hot-coffee-on-table-in-the-cafe-free-photo.jpg",
        menu: [
            { name: "Cheesy Chicken Burger", price: 300 },
            { name: "Death by Chocolate", price: 180 },
            { name: "Cold Coffee", price: 150 },
            { name: "Peri Peri Fries", price: 120 }
        ]
    },
    {
        resName: "The Black Pearl",
        cuisine: "BBQ, North Indian, Buffet",
        rating: "4.1",
        price: 1200,
        imageUrl: "https://tse1.mm.bing.net/th?id=OIP.Da17JD8eU4PJmPLS7_TF4QHaE8&pid=Api&P=0&h=180",
        menu: [
            { name: "Buffet Lunch (Veg)", price: 999 },
            { name: "Buffet Lunch (Non-Veg)", price: 1199 },
            { name: "Grilled Paneer Skewers", price: 350 },
            { name: "BBQ Chicken Wings", price: 400 }
        ]
    },
    {
        resName: "Chianti",
        cuisine: "Italian, Pasta, Pizza",
        rating: "3.4",
        price: 800,
        imageUrl: "https://tse3.mm.bing.net/th?id=OIP.wSuyQCcpGi9Zo9G_IgWiRAHaGw&pid=Api&P=0&h=180",
        menu: [
            { name: "Spaghetti Aglio e Olio", price: 420 },
            { name: "Four Cheese Pizza", price: 500 },
            { name: "Tiramisu", price: 250 },
            { name: "Minestrone Soup", price: 180 }
        ]
    },
];

const RestaurantPage = () => {
    const { resId } = useParams();
    const restaurant = restaurantListJS[resId]; // use index directly from route param

    if (!restaurant) return <p>Restaurant not found</p>;

    return (
        <div>
            <h1>{restaurant.resName}</h1>
            <p>Cuisine: {restaurant.cuisine}</p>
            <p>Rating: {restaurant.rating}</p>
            <p>Avg Price: ₹{restaurant.price}</p>
            <img src={restaurant.imageUrl} alt={restaurant.resName} width="300" />
            <RestaurantMenu menuItems={restaurant.menu} />
        </div>
    );
};

export default RestaurantPage;

// // Restaurantpage.js
// import { restaurantsData, RestaurantMenu } from './RestaurantMenu';
// import { useParams } from 'react-router-dom';

// const RestaurantPage = () => {
//     const {id} = useParams();
//     console.log("Restaurant ID:", id);
    
//     const restaurant = restaurantsData.find(r => r.toString().id === id);
// console.log("Restaurant Data:", restaurantsData);
//     if (!restaurant) return <p>Restaurant not found</p>;

//     return (
//         <div>
//             <h1>{restaurant.resName}</h1>
//             <RestaurantMenu menuItems={restaurant.menuItems} />
//         </div>
//     );
// };

// export default RestaurantPage;
