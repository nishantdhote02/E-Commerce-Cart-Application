import { createContext, useEffect, useState } from "react";

export let MyStore=createContext();

export let ContextProvider=({children})=>{
    const [product, setProduct] = useState( [
  {
    id: 1,
    name: "iPhone 14",
    price: 69999,
    image: "https://images.unsplash.com/photo-1663314326576-13b6ab7fd5d4?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    description:"The latest iPhone with advanced features and sleek design."
  },
  {
    id: 2,
    name: "Samsung Galaxy S23",
    price: 64999,
    image: "https://img.global.news.samsung.com/ca/wp-content/uploads/2023/02/Samsung-Galaxy-S23-Image_1-799x563.png",
    description:"A powerful smartphone with cutting-edge technology and stunning display."
  },
  {
    id: 3,
    name: "MacBook Pro",
    price: 129999,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    description:"A high-performance laptop designed for professionals and creatives."
  },
  {
    id: 4,
    name: "HP Laptop",
    price: 55999,
    image: "https://i5.walmartimages.com/asr/bcc6c25b-fd36-42e4-a17e-a7f59d45c37b.2a6f6a92ce0e376ee7347214e9266c7b.jpeg",
    description:"A reliable laptop with great performance for everyday use."
  },
  {
    id: 5,
    name: "Wireless Headphones",
    price: 3999,
    image: "https://m.media-amazon.com/images/I/81FnSOE94NL._AC_SL1500_.jpg",
    description:"Experience high-quality sound with these comfortable wireless headphones."
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 2999,
    image: "https://tse3.mm.bing.net/th/id/OIP.Lj71c6zCYaWa2J9m7dIMBgHaEf?pid=Api&P=0&h=220",
    description:"Portable Bluetooth speaker with excellent sound quality and long battery life."
  },
  {
    id: 7,
    name: "Smart Watch",
    price: 4999,
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b",
    description:"A stylish smart watch that keeps you connected and tracks your fitness."
  },
  {
    id: 8,
    name: "DSLR Camera",
    price: 45999,
    image: "https://www.adontoday.my/wp-content/uploads/2023/03/DSLR.png",
    description:"Capture stunning photos and videos with this high-quality DSLR camera."
  },
  {
    id: 9,
    name: "Gaming Mouse",
    price: 1499,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
    description:"Enhance your gaming experience with this precision gaming mouse."
  },
  {
    id: 10,
    name: "Mechanical Keyboard",
    price: 3499,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef",
    description:"A durable mechanical keyboard with customizable RGB lighting."
  },
  {
    id: 11,
    name: "Running Shoes",
    price: 2999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    description:"Comfortable and stylish running shoes for all your fitness needs."
  },
  {
    id: 12,
    name: "Backpack",
    price: 1999,
    image: "https://m.media-amazon.com/images/I/714Z+-vFyML._AC_SL1500_.jpg",
    description:"A durable backpack with multiple compartments for all your essentials."
  },
  {
    id: 13,
    name: "Sunglasses",
    price: 999,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
    description:"Stylish sunglasses that provide UV protection and enhance your look."
  },
  {
    id: 14,
    name: "Wrist Watch",
    price: 7999,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    description:"A classic wrist watch that combines elegance and functionality."
  },
  {
    id: 15,
    name: "Office Chair",
    price: 8999,
    image: "https://m.media-amazon.com/images/I/81KBbKsn6tL._AC_SL1500_.jpg",
    description:"Ergonomic office chair designed for comfort and support during long work hours."
  },
  {
    id: 16,
    name: "Table Lamp",
    price: 1499,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
    description:"A stylish table lamp that adds warmth and ambiance to any room."
  },
  {
    id: 17,
    name: "Coffee Mug",
    price: 499,
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
    description:"A ceramic coffee mug that keeps your beverages hot and adds a touch of personality to your morning routine."
  },
  {
    id: 18,
    name: "Headphones Stand",
    price: 899,
    image: "https://m.media-amazon.com/images/I/717eyxZhfBL.jpg",
    description:"A sleek headphones stand that keeps your headphones organized and easily accessible."
  },
  {
    id: 19,
    name: "Smart TV",
    price: 39999,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1",
    description:"A high-definition smart TV with built-in streaming capabilities and vibrant display."
  },
  {
    id: 20,
    name: "AirPods",
    price: 18999,
    image: "https://www.asiaone.com/sites/default/files/styles/a1_og_image/public/original_images/Sep2022/2022239_airpods_geek_culture.jpg?itok=ZxUoPW9y",
    description:"Wireless earbuds with superior sound quality and seamless connectivity."
  }
]);

    const [cart,setcart] = useState(()=>{
      let data=localStorage.getItem("cart");
      return data ? JSON.parse(data) : [];
    })

    useEffect(()=>{
      localStorage.setItem("cart",JSON.stringify(cart))
    },[cart])
    
    return (
        <MyStore.Provider value={{cart,setcart,product,setProduct}}>
            {children}
        </MyStore.Provider>
    )
}