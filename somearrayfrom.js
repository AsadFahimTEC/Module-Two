// some
// const numbers = [1, 2, 3, 4, 5]; // shows output true
// const numbers = [1, 2, 3, 7, 5]; // shows output true
// const numbers = [1, 5, 3, 7, 5]; // shows output false
// const hasEvenNumber = numbers.some((number) => number%2===0);
// console.log(hasEvenNumber);


// const currentUserRoles = ["user", "editor"];
// const currentUserRoles = ["user", "editor", "admin"];

// const featureAccessRoles = ["admin", "manager"];

// const canAccess = currentUserRoles.some((role => featureAccessRoles
//     .includes(role))
// );

// console.log(canAccess); // returns value false
// console.log(canAccess); // returns value true

// Array.from ()

// const arr = Array.from({length: 5});

// const arr = Array.from({length: 5}).fill(0);
// const arr = Array.from({length: 5}).fill(null);
// const arr = Array.from({length: 5}).fill("");
// const arr = Array.from({length: 5},(_, i) => i);
// const arr = Array.from([1, 2, 3],(value, i) => value *value);
// console.log(arr); // show 5 digits undefined array
// console.log(arr); // array fill with 0
// console.log(arr); // array fill with empty string
// console.log(arr); // shows the array index
// console.log(arr);  // shows the array square root


// find the range

const range = (start, stop, step) =>
      Array.from(
    { length: Math.ceil((stop - start) / step) },
    (_, i) => start + i * step
  );
    // console.log(range(0, 11, 1));
    // console.log(range(1, 11, 1));
    // console.log(range(1, 11, 2));
    // console.log(range(0, 11, 2));