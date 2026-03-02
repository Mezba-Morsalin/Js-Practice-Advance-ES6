const numbers = (a, b) => {
    console.log(a, b)
}
numbers();

const objects = {
    name :"Ajaz",
    age : 35,
}
delete objects.age;
console.log(objects.age);

const number = [1,2,3,4,5,6];
delete number[2];
console.log(number[2])

const name = null;
console.log(name)

function result () {
    return null
}
console.log(result())