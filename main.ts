const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./User");

const app = express();
app.use(express.json());

const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI)
  .then(() => console.log('Connected to MongoDB Atlas'))
  .catch((err: any) => console.error('MongoDB connection error:', err));

app.get('/', (req: any, res: any) => {
  res.send('MongoDB connected successfully!');
});


app.post("/add-user", async (req: any, res: any) => {
  try {
    const { name, age } = req.body;
    const newUser = new User({ name, age });
    await newUser.save();

    res.json({ message: `User ${name} is ${age} years old.` });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/users", async (req: any, res: any) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));



// 3)აღწერე პროდუქტები ინტერფეისით და გამოითვალე საერთო ფასი.
// თუ ფასი მეტია 100-ზე, დაბეჭდე "Discount available!"

interface Product {
  name: string;
  price: number;
}

const products: Product[] = [
  { name: "Laptop", price: 80 },
  { name: "Mouse", price: 25 },
  { name: "Keyboard", price: 45 }
];

let total = 0;

for (const product of products) {
  total+= product.price;
}

if (total > 100) console.log("Discount available");

// 4)შექმენი ორი ინტერფეისი  IHero და ISuperHero.

// IHero უნდა აღწერდეს ჩვეულებრივი გმირის მონაცემებს:
// name: string - გმირის სახელი
// age: number - გმირის ასაკი.

// ISuperHero უნდა დაექსთენდდეს IHero-ით და დაამატოს:
// power: string - გმირის ძალა
// level?: string - optional ველი, რომელიც განისაზღვრება მოგვიანებით

// შექმენი ფუნქცია levelUp(hero: ISuperHero): void, რომელიც:
// ამოწმებს გმირის ასაკს
// თუ ასაკი მეტია 30-ზე - level = "Pro"
// თუ ნაკლებია ან ტოლია 30-ის - level = "Newbie"
// დაბეჭდავს შედეგს კონსოლში:
// "Batman is now level: Pro"

// მინიშნება
// const hero1: ISuperHero = {
//   name: "Batman",
//   age: 35,
//   power: "Stealth",
// };

interface IHero {
  name: string;
  age: number;
}

interface ISuperHero extends IHero {
  power: string;
  level?: string;
}

const hero1: ISuperHero = {
  name: "Batman",
  age: 35,
  power: "Stealth",
};

function levelUp(hero: ISuperHero) {
  if (hero.age > 30) {
    hero.level = "Pro"
  }
  else {
    hero.level = "Newbie"
  }

  console.log(`${hero.name} is now level: ${hero.level}`);
}

levelUp(hero1)

// 5)დაწერე generic ფუნქცია, რომელიც აბრუნებს მასივის პირველ ელემენტს.

function getFirstElement<T>(arr: T[]): T {
  return arr[0]!;
}

console.log(getFirstElement(["12",23]))