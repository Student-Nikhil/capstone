import headphone from "../assets/products/headphone.png";
import iphone from "../assets/products/iphone.png";
import macbook from "../assets/products/macbook.png";
import shoes from "../assets/products/shoes.png";
import watch from "../assets/products/watch.png";
import speaker from "../assets/products/speaker.png";
import camera from "../assets/products/camera.png";
import tshirt from "../assets/products/tshirt.png";

const products = [
  {
    id: 1,
    title: "Apple AirPods Max",
    category: "Electronics",
    image: headphone,
    price: 49999,
    oldPrice: 59999,
    rating: 4.9,
    reviews: 245,
    discount: 17,
    featured: true,
    stock: true,
  },

  {
    id: 2,
    title: "iPhone 16 Pro",
    category: "Electronics",
    image: iphone,
    price: 129999,
    oldPrice: 139999,
    rating: 5,
    reviews: 420,
    discount: 8,
    featured: true,
    stock: true,
  },

  {
    id: 3,
    title: "MacBook Air M4",
    category: "Electronics",
    image: macbook,
    price: 149999,
    oldPrice: 164999,
    rating: 4.9,
    reviews: 178,
    discount: 10,
    featured: true,
    stock: true,
  },

  {
    id: 4,
    title: "Nike Air Max",
    category: "Shoes",
    image: shoes,
    price: 8999,
    oldPrice: 11999,
    rating: 4.8,
    reviews: 350,
    discount: 25,
    featured: true,
    stock: true,
  },

  {
    id: 5,
    title: "Apple Watch",
    category: "Accessories",
    image: watch,
    price: 34999,
    oldPrice: 39999,
    rating: 4.8,
    reviews: 230,
    discount: 12,
    featured: true,
    stock: true,
  },

  {
    id: 6,
    title: "Bluetooth Speaker",
    category: "Electronics",
    image: speaker,
    price: 4999,
    oldPrice: 6999,
    rating: 4.7,
    reviews: 190,
    discount: 29,
    featured: true,
    stock: true,
  },

  {
    id: 7,
    title: "Canon EOS Camera",
    category: "Electronics",
    image: camera,
    price: 78999,
    oldPrice: 89999,
    rating: 4.9,
    reviews: 150,
    discount: 12,
    featured: true,
    stock: true,
  },

  {
    id: 8,
    title: "Premium T-Shirt",
    category: "Fashion",
    image: tshirt,
    price: 1499,
    oldPrice: 1999,
    rating: 4.6,
    reviews: 98,
    discount: 25,
    featured: true,
    stock: true,
  },
];

export default products;