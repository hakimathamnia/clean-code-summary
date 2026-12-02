// Chapter 6 – Objects and Data Structures
// Author: Hakim Athamnia (github.com/hakimathamnia)

// ---------------------------------------------------------------
// 1. Data abstraction: hide HOW the data is stored
// ---------------------------------------------------------------

// BEFORE: everything is public, the caller must know the internals
const carBefore = { tankCapacityLiters: 50, litersLeft: 20 };
const fuelPercentBefore = (carBefore.litersLeft / carBefore.tankCapacityLiters) * 100;

// AFTER: private fields (#) + an interface that expresses an intention
class Car {
  #tankCapacityLiters;
  #litersLeft;

  constructor(tankCapacityLiters, litersLeft) {
    this.#tankCapacityLiters = tankCapacityLiters;
    this.#litersLeft = litersLeft;
  }

  getFuelPercentage() {
    return (this.#litersLeft / this.#tankCapacityLiters) * 100;
  }
}

// ---------------------------------------------------------------
// 2. Data/Object anti-symmetry
// ---------------------------------------------------------------

// Procedural style: data structures + functions.
// Easy to add a new FUNCTION (perimeter...), hard to add a new SHAPE.
const square = { kind: "square", side: 4 };
const circle = { kind: "circle", radius: 2 };

function area(shape) {
  switch (shape.kind) {
    case "square":
      return shape.side ** 2;
    case "circle":
      return Math.PI * shape.radius ** 2;
    default:
      throw new Error(`Unknown shape: ${shape.kind}`);
  }
}

// Object-oriented style: polymorphism.
// Easy to add a new SHAPE (just a new class), harder to add a new function.
class Square {
  constructor(side) { this.side = side; }
  area() { return this.side ** 2; }
}

class Circle {
  constructor(radius) { this.radius = radius; }
  area() { return Math.PI * this.radius ** 2; }
}

// ---------------------------------------------------------------
// 3. Law of Demeter: avoid "train wrecks" -> tell, don't ask
// ---------------------------------------------------------------
class Address {
  #city;
  constructor(city) { this.#city = city; }
  getCity() { return this.#city; }
}

class Customer {
  #address;
  constructor(name, address) {
    this.name = name;
    this.#address = address;
  }
  getAddress() { return this.#address; }      // kept only for the "before" demo
  getShippingCity() { return this.#address.getCity(); }
}

class Order {
  #customer;
  constructor(customer) { this.#customer = customer; }
  getCustomer() { return this.#customer; }    // kept only for the "before" demo
  getShippingLabel() {
    return `Ship to ${this.#customer.name} - ${this.#customer.getShippingCity()}`;
  }
}

const order = new Order(new Customer("Hakim Athamnia", new Address("Algiers")));

// BEFORE: the caller navigates the whole object graph (train wreck)
const labelBefore = `Ship to ${order.getCustomer().name} - ${order
  .getCustomer()
  .getAddress()
  .getCity()}`;

// AFTER: the caller asks the order to do the work
const labelAfter = order.getShippingLabel();

// ---------------------------------------------------------------
// 4. DTO: a pure data structure, perfect to exchange data (JSON / API)
// ---------------------------------------------------------------
const toOrderDto = (anOrder) => ({
  customerName: anOrder.getCustomer().name,
  shippingCity: anOrder.getCustomer().getShippingCity(),
});

// ---------------------------------------------------------------
console.log("Chapter 6 - Objects and Data Structures");
console.log("Fuel % before:", fuelPercentBefore, "| after:", new Car(50, 20).getFuelPercentage());
console.log("Procedural areas:", area(square), area(circle).toFixed(2));
console.log("OO areas        :", new Square(4).area(), new Circle(2).area().toFixed(2));
console.log("Label before:", labelBefore);
console.log("Label after :", labelAfter);
console.log("DTO (JSON)  :", JSON.stringify(toOrderDto(order)));
