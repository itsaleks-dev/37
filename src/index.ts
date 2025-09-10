import "./styles/main.scss";
import row from "./assets/images/row.png";

import { sumArray, createUser, OrderStatus, getOrderStatus } from "./homework";

import { createPerson, Calculator, UserProfile } from "./homework37";

const container = document.getElementById("image-container");

if (container) {
  // Добавляем картинку
  const img = document.createElement("img");
  img.src = row;
  img.alt = "row example";
  container.appendChild(img);

  // Добавляем текст
  const message = document.createElement("h1");
  message.textContent = "Hello Webpack + TypeScript 🚀";
  container.appendChild(message);
}


console.log("=== Перевірка #1 sumArray ===");
console.log(sumArray([1, 2, 3, 4]));
console.log(sumArray([]));

console.log("=== Перевірка #2 createUser ===");
const user1 = createUser("Анна", 25);
const user2 = createUser("Іван", 30, false);
console.log(user1);
console.log(user2);

console.log("=== Перевірка #3 getOrderStatus ===");
console.log(getOrderStatus(OrderStatus.Pending));
console.log(getOrderStatus(OrderStatus.Shipped));
console.log(getOrderStatus(OrderStatus.Delivered));
console.log(getOrderStatus(OrderStatus.Cancelled));


const newPerson = createPerson("Олександр", 31, false);
console.log(newPerson);

const calculator = new Calculator();
console.log(calculator.add(2, 3));
console.log(calculator.multiply(3, 4));

const profile = UserProfile.createProfile("John Doe", "john@example.com");
console.log(profile);