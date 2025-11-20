// const obj = {
//     nextLevel: {courseId: "level2"},
//     "Programming Hero": {courseId: "level1"},
// }
// // console.log(obj);
// // console.log(obj.nextLevel); // access nextLevel
// // console.log(obj["Programming Hero"]); // access Programming Hero
// console.log(obj["nextLevel"]); 

// another example
// const obj = {};
// obj.nextLevel = {courseId: "level2"};
// obj[true]= {courseId: "level1"};
// console.log(obj); // access obj elements

// const course1 = {name: "Programming Hero"};
// const course2 = {name: "Next Level Web Development"};
// const obj = {};
// obj.nextLevel = {courseId: "level2"};
// obj[course1]= {courseId: "level1"};
// console.log(obj); // convert to object object
// console.log(obj["[object object]"]);

// const course1 = {name: "Programming Hero"};
// const course2 = {name: "Next Level Web Development"};
// const obj = {};
// obj[course2]= {courseId: "level2"};
// obj[course1]= {courseId: "level1"};
// console.log(obj);


// map method
const course1 = {name: "Programming Hero"};
const course2 = {name: "Next Level Web Development"};

// const courses = [["Programming Hero", "Level1"],["Next Level", "Level2"],
// ];
const courses = [[course1, "Level1"],[course2, "Level2"],
];
const map = new Map(courses);
// map.set(course1, {courseId: "level1"});
// map.set(course2, {courseId: "level2"});
// // console.log(map);
// console.log(map.size); // get the size
// map.delete(course1); // delete
// console.log(map.has(course1)); // find specific obj key

// map.forEach((value, key) =>console.log("key:", key, "value:", value)); // foreach iteration
// map.forEach((value, key) =>console.log(key.name = "Shohoz Shorol Simple "+ key.name)); // add key name 
// console.log(map);
// console.log(map.keys()); // find map iterator
// console.log([...map.keys()]); // get in array of objects
// console.log([...map.values()]); // get values of objects


// for(let key of map.keys()){
//     // console.log(key);
//     key.name = "Shohoz Shorol Simple "+ key.name;
// }
// console.log(map); // find new name using map 
// console.log(map.entries()); // individual array gets

console.log(map);