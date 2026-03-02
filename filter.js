const countries = ["Bangladesh", "Pakistan", "Turkey", "China", "Russia", "Brazil", "Bahrain"];

const bCountries = countries.filter(country => country[0] === "B");
console.log(bCountries);

const products = [
    {
    name : "Lenovo",
    device :"tablet",
    price : 15400,
    },

    {
    name : "Samsung",
    device :"Phone",
    price : 157000,},
    {
    name : "Sony",
    device :"TV",
    price : 177000,
    }

]
const price = products.filter(product => product.price < 50000);
console.log(price)