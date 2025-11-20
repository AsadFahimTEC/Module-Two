// sort
const numbers = [40, 100, 1, 5, 25, 10];
const fruits = ["Banana", "apple", "Cherry", "date"];

// const sortedNumber = numbers.sort();
// const sortedNumber = numbers.sort((a, b) => a-b);
// console.log(numbers); // numbers will be sorting
// console.log(sortedNumber); //  numbers will be sorting (implace sorting)

fruits.sort(); // captial words shown this is a problem

// problem solve code
fruits.sort((a,b)=>a.localeCompare(b)); // shown sort in ascending orders
// console.log(fruits);


// Nested array flat

const arr = [1, 2, 3, [4, 5, [6, 7, [8, 9, [10, 11]]]]];
const flatArr = arr.flat(Infinity); // infinity converts to infinite number of layer in an array
// console.log(flatArr);


const tagsFromPosts = [
  ["javascript", "react", "css"],
  ["node", "express"],
  ["css", "html", "react"],
];

const filterTags = [...new Set(tagsFromPosts.flat())]; // remove duplicate data
console.log(filterTags);