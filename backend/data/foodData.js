// backend/data/foodData.js
const foodItems = [
  {
    name: "Margherita Pizza",
    category: "Fast Food",
    image: "/images/pizza.jpg",
    description: "Classic cheese pizza with fresh basil",
    price: 2000,
    available: true
  },
  {
    name: "Chicken Biryani",
    category: "Rice",
    image: "/images/biryani.jpg",
    description: "Spicy chicken biryani with raita",
    price: 850,
    available: true
  },
  {
    name: "Cake",
    category: "Sweet Dish",
    image: "/images/cake.jpg",
    description: "Delicious cake",
    price: 900,
    available: true
  },
  {
    name: "Fish",
    category: "Sea Food",
    image: "/images/fish.jpg",
    description: "Grilled fish with spices",
    price: 650,
    available: true
  },
    {
    name: "Mutton",
    category: "Qorma",
    image: "/images/mutton.jpg",
    description: "Mutton Qorma is delicious",
    price: 850,
    available: true
  },
    {
    name: "burger",
    category: "Fast Food",
    image: "/images/burger.jpg",
    description: "Burger is so spicy",
    price: 450,
    available: true
  },
    {
    name: "Coffee",
    category: "Latte",
    image: "/images/Screenshot_17-7-2025_34631_.jpeg",
    description: "coffee is so cool",
    price: 750,
    available: true
  },
 {
    name: "Wings",
    category: "Fast Food",
    image: "/images/wings.jpg",
    description: "Grilled fish with spices",
    price: 950,
    available: true
  },
 {
    name: "Momos",
    category: "Sea Food",
    image: "/images/momos.jpg",
    description: "Its so Delicious",
    price: 650,
    available: true
  },
   {
    name: "Egg fried Rice",
    category: "Rice",
    image: "/images/egg.jpg",
    description: "Rice is favourite food  with spices",
    price: 550,
    available: true
  },


 {
    name: "Prowns",
    category: "Sea Food",
    image: "/images/jihnge.jpg",
    description: "Its a Delicious ",
    price: 1950,
    available: true
  },

 {
    name: "vegetable rice",
    category: "Rice",
    image: "/images/rice.jpg",
    description: "",
    price: 650,
    available: true
  },
 {
    name: "Tea",
    category: "Latte",
    image: "/images/tea.jpg",
    description: "Green tea  is  very tasty",
    price: 250,
    available: true
  },
 {
    name: "Coffee",
    category: "Latte",
    image: "/images/cup.jpg",
    description: "tea  is  very tasty",
    price: 250,
    available: true
  },
{
    name: "Snacks",
    category: "Latte",
    image: "/images/samosa.jpg",
    description: " tasty",
    price: 250,
    available: true
  },
{
    name: "Donuts",
    category: "Sweet Dish",
    image: "/images/donuts.jpg",
    description: "Delicious cake",
    price: 500,
    available: true
  },
  {
    name: "Gulab jamun",
    category: "Sweet Dish",
    image: "/images/gulabjaman.jpg",
    description: "Delicious",
    price: 1000,
    available: true
  },
  {
    name: "Biscuit",
    category: "Sweet Dish",
    image: "/images/biscuit.jpg",
    description: "Delicious",
    price: 800,
    available: true
  },
  {
    name: "White karahi",
    category: "Qorma",
    image: "/images/white karahi.jpg",
    description: "Its a very Yummy",
    price: 900,
    available: true
  },

 {
    name: "Kabab",
    category: "Qorma",
    image: "/images/kabab.jpg",
    description: "Its a very Yummy",
    price: 600,
    available: true
  },
  
 {
    name: "Cheezy Mirch",
    category: "Qorma",
    image: "/images/vege.jpg",
    description: "Its a very Yummy",
    price: 600,
    available: true
  },

   {
    name: "Fruit Salad",
    category: "Healthy food",
    image: "/images/fruitsalad.jpg",
    description: "Its a very Yummy",
    price: 600,
    available: true
  },
  {
    name: "Salad",
    category: "Healthy food",
    image: "/images/apple.jpg",
    description: "Its a very Yummy",
    price: 300,
    available: true
  },
    {
    name: "Sandwitch",
    category: "Healthy food",
    image: "/images/fastfood.jpg",
    description: "Its a very healthy for eating",
    price: 600,
    available: true
  },
    {
    name: "Soup",
    category: "Healthy food",
    image: "/images/soup.jpg",
    description: "Its a very Yummy",
    price: 900,
    available: true
  },
{
    name: "Shuwarma",
    category: "Fast Food",
    image: "/images/shuarma.jpg",
    description: "Classic shuwarma with fresh basil",
    price: 400,
    available: true
},
 {
    name: "Suchi",
    category: "Sea Food",
    image: "/images/sea.jpg",
    description: "Grilled suchi with spices",
    price: 1800,
    available: true
  },

 {
    name: " Daal Rice",
    category: "Rice",
    image: "/images/dal.jpg",
    description: "dal chawal is the best food for pakistani",
    price: 750,
    available: true
  },

]



module.exports = { foodItems };

  // Generate unique categories
 const foodCategories = [...new Set(foodItems.map(item => item.category))].map(
   (cat, index) => ({
      _id: index + 1,
       categoryName: cat
     })
   );

   // API Route
     router.get("/", (req, res) => { res.json([foodItems, foodCategories]);
 });
   module.exports = router;
