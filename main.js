const store = {
  name: "Tech Store",
  address: {
    city: "Bishkek",
    street: "Chyi 120"
  },
  products: [
    {
      id: 1,
      title: "iPhone 14",
      price: 900,
      category: "smartphones",
      rating: 4.8,
      info: {
        brand: "Apple",
        stock: 12
      }
    },
    {
      id: 2,
      title: "Samsung Galaxy S23",
      price: 850,
      category: "smartphones",
      rating: 4.7,
      info: {
        brand: "Samsung",
        stock: 7
      }
    },
    {
      id: 3,
      title: "AirPods Pro",
      price: 250,
      category: "accessories",
      rating: 4.9,
      info: {
        brand: "Apple",
        stock: 20
      }
    }
  ],
  user: {
    id: 101,
    name: "Ali",
    contacts: {
      email: "ali@mail.com"
    }
  }
};

const { name, products, user } = store;
const { city, street } = store.address;

console.log("Название магазина:", name);
console.log("Товары:", products);
console.log("Пользователь:", user);

console.log(`Магазин находится по адресу: ${city}, ${street}`);


const allProducts = [...products];

allProducts.push({
  id: 4,
  title: "Xiaomi Power Bank",
  price: 40,
  category: "accessories",
  rating: 4.5,
  info: {
    brand: "Xiaomi",
    stock: 15
  }
});

console.log("Все товары:", allProducts);


function sumPrices(...prices) {
  return prices.reduce((sum, price) => sum + price, 0);
}

console.log(sumPrices(100, 200, 300)); // 600