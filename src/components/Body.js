
import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// Restaurant data with menu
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

const Body = () => {
    const [searchText, setSearchText] = useState("");
    const [restaurantList, setrestaurantList] = useState(restaurantListJS);

    useEffect(() => {
        console.log("useEffect called");
    }, []);

    return (
        <div className="body">
            <div className="filter">
                <div className="search">
                    <input
                        type="text"
                        className="search-box"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                    />
                    <button
                        onClick={() => {
                            const filteredList = restaurantListJS.filter((res) =>
                                res.resName.toLowerCase().includes(searchText.toLowerCase())
                            );
                            setrestaurantList(filteredList);
                        }}
                    >
                        Search
                    </button>
                </div>

                <button
                    className="filter-btn"
                    onClick={() => {
                        const filteredList = restaurantListJS.filter(
                            (res) => parseFloat(res.rating) > 4.0
                        );
                        setrestaurantList(filteredList);
                    }}
                >
                    Top Rated Restaurant
                </button>
            </div>

            <div className="res-container">
                {restaurantList.map((restaurant, index) => (
                    <Link  to={"/restaurants/" + index} key={index}>
                        <RestaurantCard 
                            resName={restaurant.resName}
                            cuisine={restaurant.cuisine}
                            rating={restaurant.rating}
                            price={restaurant.price}
                            imageUrl={restaurant.imageUrl}
                        />
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Body;





// const Body = () => {
//     //local state variable
    
//     const [searchText, setSearchText] = useState("");

// //      const restaurantListJS = [
// //     {
// //         resName: "Meghana Foods",
// //         cuisine: "Biryani, North Indian, Asian",
// //         rating: "4.5",
// //         price: 600,
// //         imageUrl: "https://madhurasrecipe.com/wp-content/uploads/2022/12/Chicken-Biryani-Featured.jpg",
// //         menu: [
// //             { name: "Chicken Biryani", price: 280 },
// //             { name: "Mutton Biryani", price: 340 },
// //             { name: "Paneer Butter Masala", price: 220 },
// //             { name: "Butter Naan", price: 40 }
// //         ]
// //     },
// //     {
// //         resName: "KFC",
// //         cuisine: "Burger, Fast Food",
// //         rating: "4.0",
// //         price: 450,
// //         imageUrl: "https://tse2.mm.bing.net/th?id=OIP.gQ5XM7L15kRHDY9AeBtwzwHaFj&pid=Api&P=0&h=180",
// //         menu: [
// //             { name: "Zinger Burger", price: 160 },
// //             { name: "Popcorn Chicken", price: 190 },
// //             { name: "French Fries", price: 100 },
// //             { name: "Pepsi", price: 50 }
// //         ]
// //     },
// //     {
// //         resName: "Domino's Pizza",
// //         cuisine: "Pizza, Italian, Fast Food",
// //         rating: "4.0",
// //         price: 500,
// //         imageUrl: "https://tse1.mm.bing.net/th?id=OIP.vUyV0eucBiddwc4K42TvdgHaE8&pid=Api&P=0&h=180",
// //         menu: [
// //             { name: "Margherita Pizza", price: 250 },
// //             { name: "Veg Extravaganza", price: 380 },
// //             { name: "Garlic Breadsticks", price: 120 },
// //             { name: "Choco Lava Cake", price: 90 }
// //         ]
// //     },
// //     {
// //         resName: "Empire Restaurant",
// //         cuisine: "South Indian, Biryani, Tandoori",
// //         rating: "4.3",
// //         price: 550,
// //         imageUrl: "https://i.pinimg.com/originals/f1/1a/7d/f11a7dd02df6a79590d8cd08934f24d8.jpg",
// //         menu: [
// //             { name: "Chicken 65", price: 260 },
// //             { name: "Empire Special Biryani", price: 300 },
// //             { name: "Tandoori Chicken", price: 320 },
// //             { name: "Ghee Rice", price: 100 }
// //         ]
// //     },
// //     {
// //         resName: "Truffles",
// //         cuisine: "American, Desserts, Cafe",
// //         rating: "4.6",
// //         price: 700,
// //         imageUrl: "https://static.vecteezy.com/system/resources/previews/029/181/416/non_2x/cup-of-hot-coffee-on-table-in-the-cafe-free-photo.jpg",
// //         menu: [
// //             { name: "Cheesy Chicken Burger", price: 300 },
// //             { name: "Death by Chocolate", price: 180 },
// //             { name: "Cold Coffee", price: 150 },
// //             { name: "Peri Peri Fries", price: 120 }
// //         ]
// //     },
// //     {
// //         resName: "The Black Pearl",
// //         cuisine: "BBQ, North Indian, Buffet",
// //         rating: "4.1",
// //         price: 1200,
// //         imageUrl: "https://tse1.mm.bing.net/th?id=OIP.Da17JD8eU4PJmPLS7_TF4QHaE8&pid=Api&P=0&h=180",
// //         menu: [
// //             { name: "Buffet Lunch (Veg)", price: 999 },
// //             { name: "Buffet Lunch (Non-Veg)", price: 1199 },
// //             { name: "Grilled Paneer Skewers", price: 350 },
// //             { name: "BBQ Chicken Wings", price: 400 }
// //         ]
// //     },
// //     {
// //         resName: "Chianti",
// //         cuisine: "Italian, Pasta, Pizza",
// //         rating: "3.4",
// //         price: 800,
// //         imageUrl: "https://tse3.mm.bing.net/th?id=OIP.wSuyQCcpGi9Zo9G_IgWiRAHaGw&pid=Api&P=0&h=180",
// //         menu: [
// //             { name: "Spaghetti Aglio e Olio", price: 420 },
// //             { name: "Four Cheese Pizza", price: 500 },
// //             { name: "Tiramisu", price: 250 },
// //             { name: "Minestrone Soup", price: 180 }
// //         ]
// //     },
// // ];


//     const [restaurantList, setrestaurantList] = useState(restaurantListJS);
//     const [filteredRestaurantList, setFilteredRestaurantList] = useState(restaurantListJS);
//      useEffect(()=>{
//         console.log("useEffect called");
//     }, []);
   

//  console.log("render");


//      return (
//         <div className="body">
//             <div className="filter">
//                 <div className="search">
//                     <input type="text" className="search-box"
//                     value ={searchText} onChange={(e) => setSearchText(e.target.value)} />
//                     <button onClick={() => {
//                         console.log(searchText);
//                         const filteredList = restaurantList.filter(
//                             (res) => res.resName.toLowerCase().includes(searchText.toLowerCase())
//                         );
//                         setrestaurantList(filteredList);
//                     }}>Search</button>
//                 </div>
                
//                 <button 
//                 className="filter-btn" 

//                 onClick={()=> {
//                     //setrestaurantList()
//                    //logic to filter
//                    // Filter restaurants with rating greater than 4
//                    const filteredList = restaurantList.filter(res => parseFloat(res.rating) > 4.0);

//                    console.log(filteredList);
//                    setrestaurantList(filteredList);

//                     }}>
                        
//                         Top Rated Restaurant
//                         </button>
//             </div>
//             <div className="res-container">
//                     {restaurantList.map((restaurant, index) => (
//    <Link to={"/restaurants/" + index} key={index}>
//     <RestaurantCard
//         resName={restaurant.resName}
//         cuisine={restaurant.cuisine}
//         rating={restaurant.rating}
//         price={restaurant.price}
//         imageUrl={restaurant.imageUrl}
//     />
// </Link>

// ))}

                    
                
//             </div>
//         </div>
//     );
// };
// //const withpramotedLabel = (RestaurantList)
//  <Link to={"/restaurants/" + index} key={index}>
//     <RestaurantCard
//         resName={restaurant.resName}
//         cuisine={restaurant.cuisine}
//         rating={restaurant.rating}
//         price={restaurant.price}
//         imageUrl={restaurant.imageUrl}
//     />
// </Link>

// export default Body;