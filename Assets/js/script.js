//Task 1
let a = 10, b=20, c=30;
console.log(a, b, c);

//Task 2
let myAge=25;
console.log(myAge);

//Task 3
let city="Chennai";
console.log(city);

//Task 4
let variable1=5, variable2=10, temp;
console.log("Before swapping: variable1 =", variable1, "variable2 =", variable2);
temp = variable1;
variable1 = variable2;
variable2 = temp;
console.log("After swapping: variable1 =", variable1, "variable2 =", variable2);

//Task 5
let firstName="Mageshwari", lastName="Sundarrajan";
console.log("Full Name:", firstName , lastName);

//Task 6
let variablewithoutvalue;
console.log(variablewithoutvalue);

//Task 7
variablewithoutvalue = "Now it has a value";
console.log(variablewithoutvalue);

//Task 8
console.log("The type of variablewithoutvalue is:", typeof variablewithoutvalue);

//Task 9
let productStockCount = 100;
console.log("Product Stock Count:", productStockCount);

//Task 10
let soldProducts = 1;
console.log("Sold Products:", soldProducts);
productStockCount = productStockCount - soldProducts;
console.log("Updated Product Stock Count:", productStockCount);

//Task 11
const taxRate = 0.07;
console.log("Tax Rate:", taxRate);

//Task 12
let width = 5, height = 10;
console.log("Width =", width, "Height =", height);

//Task 13
let student1 = "Bala", student2 = "Amirtha", student3 = "Kavinaya";
console.log("Students:", student1, student2, student3);

//Task 14
let camelCaseVariable = "This is a camelCase variable";
console.log("Camel Case Variable:", camelCaseVariable);

//Task 15
let gadgetPrice = 299.99;
console.log("Gadget Price:", gadgetPrice);

//Task 16

var sameName="Using var keyword";
console.log(sameName);
{
let sameName="Using let keyword";
console.log(sameName);
}

//Task 17
let loginStatus = false;
console.log("Login Status:", loginStatus);

//Task 18
loginStatus = true;
console.log("Updated Login Status:", loginStatus);

//task 19
let day="Monday", month="January", year=2024;
console.log("Date:", day, month, year);

//Task 20

let allVariables = {
    a, b, c,
    myAge,
    city,
    variable1, variable2, temp,
    firstName, lastName,
    variablewithoutvalue,
    productStockCount,
    soldProducts,
    taxRate,
    width, height,
    student1, student2, student3,
    camelCaseVariable,
    gadgetPrice,
    loginStatus,
    day, month, year
};

console.log(allVariables);

//Task 21
let myName = "Mageshwari";
console.log("Name:", myName);

//Task 22
let email = "mageshwari@example.com";
console.log("Email:", email);

//Task 23
let combined = myName + " , " + email;
console.log("Combined:", combined);

//Task 24 - Template literals
let name = "Mageshwari";
let age = 25;
console.log(`My name is ${name} and I am ${age} years old.`);

//Task 25 - Length of string
let cityName = "Chennai";
console.log("Length of the variable cityName:", cityName.length);

//Task 26 - Uppercase
console.log("Uppercase:", cityName.toUpperCase());

//Task 27 - Lowercase
console.log("Lowercase:", cityName.toLowerCase());

//Task 28 - First character
console.log("First character:", cityName[0]);

//Task 29 - Last character
console.log("Last character:", cityName[cityName.length - 1]);

//Task 30 - Type of string
console.log("Type of the variable cityName:", typeof cityName);

//Task 31 - Sentence
let sentence = "I am doing my Day 1 Task.";
console.log(sentence);

//Task 32 - Add space using concatenation
let word1 = "Hello";
let word2 = "World";
console.log(word1 + " " + word2);

//Task 33 - Password string
let password = "myPassword123";
console.log("Password:", password);

//Task 34 - Replace a word
let text = "I like my Son";
let newText = text.replace("Son", "son and daughter");
console.log(newText);

//Task 35 - Hello, User
let user = "User";
console.log("Hello, " + user);

//Task 36 - Number variable for price
let price = 100;
console.log("Price:", price);

//Task 37 - Add two numbers
let num1 = 10;
let num2 = 20;
console.log("Sum:", num1 + num2);

//Task 38 - Decimal number
let decimalNumber = 99.99;
console.log("Decimal:", decimalNumber);

//Task 39 - Type of number
console.log("Type:", typeof price);

//Task 40 - Total price of 3 items
let item1 = 50;
let item2 = 30;
let item3 = 20;
let totalPrice = item1 + item2 + item3;
console.log("Total Price:", totalPrice);

//Task 41 - Average of 5 numbers
let n1 = 10, n2 = 20, n3 = 30, n4 = 40, n5 = 50;
let average = (n1 + n2 + n3 + n4 + n5) / 5;
console.log("Average:", average);

//Task 42 - Marks and percentage
let marks = 450;
let totalMarks = 500;
let percentage = (marks / totalMarks) * 100;
console.log("Percentage:", percentage + "%");

//Task 43 - Round decimal
let decimal = 12.56;
console.log("Rounded:", Math.round(decimal));

//Task 44 - Boolean isLoggedIn
let isLoggedIn = false;
console.log("isLoggedIn:", isLoggedIn);

//Task 45 - Boolean isAdmin
let isAdmin = false;
console.log("isAdmin:", isAdmin);

//Task 46 - Change false to true
isLoggedIn = true;
console.log("Updated isLoggedIn:", isLoggedIn);

//Task 47 - Type of boolean
console.log("Type:", typeof isAdmin);

//Task 48 - Compare two numbers
let number1 = 10;
let number2 = 20;
let result = number1 < number2;
console.log("Comparison of number Result:", result);

//Task 49 - Age above 18
let isAdult = age > 18;
console.log("Is Adult:", isAdult);

//Task 50 - Toggle variable
let toggle = false;
toggle = !toggle;
console.log("Toggled Value:", toggle);

//Task 51 - Product availability
let isProductAvailable = true;
console.log("Product Available:", isProductAvailable);

//Task 52 - Dark mode
let darkMode = false;
console.log("Dark Mode:", darkMode);

//Task 53 - Message using boolean
if (isProductAvailable) {
    console.log("Product is available");
} else {
    console.log("Product is not available");
}

//Task 54 - Student object
let student = {
    name: "Bala",
    age: 20,
    grade: "A"
};
console.log(student);

//Task 55 - Product object
let product = {
    name: "Laptop",
    price: 50000,
    inStock: true
};
console.log(product);

//Task 56 - Dot notation
console.log("Student Name:", student.name);

//Task 57 - Bracket notation
console.log("Product Price:", product["price"]);

//Task 58 - Delete property
delete student.grade;
console.log("After delete:", student);

//Task 59 - Type of object
console.log("Type:", typeof student);

//Task 60 - Array of fruits
let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
console.log("Fruits:", fruits);

//Task 61 - null and undefined types
let value1 = null;
let value2;
console.log("Type of null:", typeof value1);
console.log("Type of undefined:", typeof value2);

//Task 62 - Array of 3 colors
let colors = ["Red", "Green", "Blue"];
console.log(colors);

//Task 63 - Array of 5 numbers
let numbers = [10, 20, 30, 40, 50];
console.log(numbers);

//Task 64 - Mixed data types array
let mixedArray = ["Bala", 25, true, null];
console.log(mixedArray);

//Task 65 - Empty array and add values
let emptyArray = [];
emptyArray.push("Apple");
emptyArray.push("Banana");
console.log(emptyArray);

//Task 66 - Type of array
console.log("Type of array:", typeof colors);

//Task 67 - Student names array
let students = ["Bala", "Amirtha", "Kavinaya"];
console.log(students);

//Task 68 - Null variable
let data = null;
console.log(data);

//Task 69 - Type of null
console.log("Type of null:", typeof data);

//Task 70 - User profile picture as null
let profilePic = null;
console.log(profilePic);

//Task 71 - Change value to null
let tempValue = "Some value";
tempValue = null;
console.log(tempValue);

//Task 72 - Variable without value
let unassigned;

//Task 73 - Print unassigned variable
console.log(unassigned);

//Task 74 - Type of undefined variable
console.log("Type:", typeof unassigned);

//Task 75 - Assign value later
unassigned = "Now assigned";
console.log(unassigned);