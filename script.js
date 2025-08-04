let products = ["hleb", "mleko", "jogurt"]

console.log(products, products [3]);

products.push("novine");
console.log(products[3]);

products.splice(0, 2);
console.log(products);

let cars = ["BMW", "Audi", "Mercedes"];
console.log(cars);
cars[0] = "Zastava";
console.log(cars);

cars.sort();
console.log(cars);

let personalID ={
    name: "Sasa",
    lastName: "Osmanovic",
    dateOfBirth: "09/09/1983",
    hobbies: [ "programing","playing the guitar", "fishing"]
};

console.log(personalID.name, personalID.dateOfBirth);
// KAKO SE DODAJE U OVOM SLUCAJU VISINA NA VEC POSTOJECU VARIJABLU
personalID.height = 174.5;
console.log(personalID);

console.log(personalID.hobbies[0]);

let sentence = personalID.name+ " has gone " +personalID.hobbies[2];
console.log(sentence);

let shop = {
    name:  "Moj Shop",
    products: ["majce", "duksevi", "pamtalone"],
    open: 08,
    close: 20,
  };
 console.log(shop.products);
 console.log(" It open at "+ shop.open+ " " +  "Close at"+ " " + shop.close)