"use strict";
//? string
let message = "Hello! good morning";
// message = 45; - error because of static typing
console.log(message);
//?number
let num = 100;
console.log(num);
//? boolean
let ischecked = true;
console.log(ischecked);
//? Array
let arr = [1, 2, 3, 4, 5];
for (let array of arr) {
    console.log(array);
}
//?any - if we give this no need to specify the datatype 
//? and it will automatically specifies the type of data and allows the dynamic typing(reassigning by diff values)
let val = "this is string";
val = 123;
val = false;
console.log(val);
