const numbers = [1,2,3,4,5,6,7,8,9,10];
// const double =[];
// for (const number of numbers) {
//     double.push(number*2)
// }
// console.log(double)

const doubleNumber = numbers.map(number => number * 2);
// console.log(doubleNumber);
const squareNumber = numbers.map(number => number * number);
// console.log(squareNumber);

const countries = ["Bangladesh", "Pakistan", "Turkey", "China", "Russia"];
const firstLetter = countries.map(country => country[0]);
// console.log(firstLetter)

const products = [
    {
        name : "Lenovo",
    device :"tablet",
    price : 15400,
    },

    {name : "Samsung",
    device :"Phone",
    price : 157000,},
    {
    name : "Sony",
    device :"TV",
    price : 177000,
    }

]
const price = products.map( product => product.price * 3);
// console.log(price);

const name = products.map((product, index, productsArray) => {
    const upperCase = product.name.toUpperCase();
    // console.log(index, upperCase, productsArray)
    return upperCase;
})
// console.log(name);

const each = products.forEach(product => product.name);
console.log(each)