// Task 1 – Student Registration

let studentName = "ISHWARYA";
let department = "BCA";
let cgpa = 9;
let status = cgpa >=7? "Eligible":"Not Eligible"

console.log("Student Name: " + studentName )
console.log("Department: " + department)
console.log("CGPA: " + cgpa)
console.log("Status: "+status)

// Task 2 – Online Shopping Bill

let productPrice = 3000;
let quantity = 4;

let total=productPrice * quantity
console.log("Total: "+total)

if(total>=5000){
    discount=total * 0.10
    console.log("Discount:"+discount)
}
else{
    console.log("No discount Offer")
}

let final = total - discount

console.log("Final Price: "+final)

// Task 3 – Employee Salary

let basicSalary = 40000;
let bonus = 7000;
let tax = 3000;

console.log("Basic Salary: " + basicSalary )
console.log("Bonus: " +bonus )
console.log("Tax: " + tax)

let netsalary = basicSalary + bonus - tax

console.log("Net Salary:" + netsalary)

// Task 4 – Movie Ticket Booking

let movie = "GHILLI";
let ticketPrice = 200;
let tickets = 4;

console.log("Movie: " + movie )
console.log("Tickets: " + ticketPrice)

let totalprice =  ticketPrice * tickets
console.log("Total: " + totalprice)

// Task 5 – Login System

let username = "ISHWARYA";
let password = "54321";

if(username === "ISHWARYA" && password === "54321" ){
    console.log("Login Success")
}
else{
    console.log("Invalid Username or Password")
}

// Task 6 – Electricity Bill

let units = 250
let bill;

if(units<=100){
    bill =  units* 5
}
else if(units<=200){
   bill = (100 * 5) + ((units - 100) * 7);
}
else{
    bill = (100 * 5) + (100 * 7) + ((units - 200) * 10);
}

console.log("Units: " + units )
console.log( "Total Bill: " + bill)

// Task 7 – Restaurant Order

let menu = ["Dosa","Idly","Poori","Meals"];

console.log("First Item: " + menu[0])
console.log("Last Item: " + menu[menu.length-1])
console.log("Total Items: " + menu.length)

menu.push("FriedRice")
menu.splice(1,1)
console.log(menu)

// Task 8 – Employee Object

let employee = {
 name:"MANI",
 role:"Frontend Developer",
 salary:35000
}
console.log("Employee Name: " + employee.name)
console.log("Role: " + employee.role)
console.log("Salary: " + employee.salary )

// Task 9 – Product Inventory

let products = [
"Mouse",
"Keyboard",
"Monitor",
"CPU",
"Speaker"
];

for(let i=1; i<=products.length; i++){
    console.log(i+1 ,products[i])
}

// Task 10 – Function

calculateArea=(length , width)=>{
    return length * width;
}
console.log("Area: "+ calculateArea (+ 20,10))

// Task 11 - Bank Deposit

let Balance = 7000;

function Deposit(amount){
    Balance += amount
}

function Withdraw(amount){
    Balance -= amount
}
Deposit(3000);
Withdraw(2000);

console.log("Final Amount: " + Balance)

// Task 12 - Callback Function

function addition(a,b){
     return(a+b)
}

function Callback2(callback ,a,b){
    console.log(callback(a,b))
    console.log("Calculation Completed")
}
 Callback2(addition,10,20)

 // Task 13 - Generator Function

 function* couponCode() {
    yield "WELCOME10";
    yield "SAVE20";
    yield "SUPER30";
    yield "BIG50";
    yield "MEGA100";
}

let coupon = couponCode();

console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);

// Task 14 - Currying

function discountValue(a) {
    return function (b) {
        return function (c) {
            return a + b + c
        }
    }
}

console.log("DiscountValue: " + discountValue(10)(20)(30))

// Task 15 – Spread Operator

let frontend = ["HTML","CSS","JS"]
let backend = ["Node","Express","MongoDB"]

console.log(...frontend, ...backend)

// Task 16 - Rest Operator

function sum(...numbers){
    let final = 0;

    for(let num of numbers){
        final += num
    }
    console.log(final)
}
sum(10,20,30,40,50)

// Task 17 – Array Destructuring

let colors = ["Red","Blue","Green","Yellow"];
let [color1, color2, color3, color4] = colors;

console.log(color1);
console.log(color2);
console.log(color3);
console.log(color4);

// Task 18 – Object Destructuring

let userz = {
name:"KUMAR",
city:"DINDIGUL",
role:"Developer"
}

let {name, city, role} = userz;

console.log(name)
console.log(city)
console.log(role)

// Task 19: Shopping Cart

let cart = ["Mobile", "Laptop", "Watch"];

console.log("Cart: ",cart);

cart.push("Washing Machine");
console.log("after push(): ",cart);

cart.pop();
console.log("after pop(): ",cart);

cart.shift();
console.log("after shift(): ",cart);

cart.unshift("Tablet");
console.log("after unShift: ",cart);

// Task 20: Product Search

let Products = ["Laptop", "Mouse", "Keyboard", "Monitor", "Speaker"];

if(Products.includes("Monitor")){
    console.log("Product Available")
}

else{
    console.log("Out of Stock")
}