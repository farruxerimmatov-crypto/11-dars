// 1-masala
// let arr1 = [3, 7, 3, 2, 3, 7, 7, 8, 7];
// let max = 0, element;
// for (let num of arr1) {
//   let count = arr1.filter(n => n === num).length;
//   if (count > max) { max = count; element = num; }
// }
// console.log({ element, count: max });

// 2-masala
// function countEvens(arr) {
//   return arr.filter(n => n % 2 === 0).length;
// }
// console.log(countEvens([1, 2, 3, 4]));

// 3-masala
// let arr3 = [1, 2, 2, 3, 4, 4, 5];
// let res3 = arr3.filter(n => arr3.indexOf(n) === arr3.lastIndexOf(n));
// console.log(res3);

// 4-masala
// let str4 = "Men JavaScript organmoqdaman";
// console.log(str4.split(" ").reverse().join(" "));

// 5-masala
// function onlyDigits(str) {
//   return /^[0-9]+$/.test(str);
// }
// console.log(onlyDigits("12345"));
// console.log(onlyDigits("12a35"));

// 6-masala
// let arr6 = ["elephant", "apple", "tree", "cheese", "banana"];
// let res6 = arr6.filter(w => (w.match(/e/g) || []).length >= 2);
// console.log(res6);

// 7-masala
// let arr7 = ["abs", "dog", "xyz", "apple"];
// let res7 = arr7.filter(w => w.split('').join('') === [...w].sort().join(''));
// console.log(res7);

// 8-masala
// function toArray(num) {
//   return String(num).split('').map(Number);
// }
// function toNumber(arr) {
//   return Number(arr.join(''));
// }
// console.log(toArray(235)); 
// console.log(toNumber([2,3,5])); 

// 9-masala
// function measureDepth(arr) {
//   return Array.isArray(arr) ? 1 + measureDepth(arr[0] || []) : 0;
// }
// console.log(measureDepth([])); 
// console.log(measureDepth([[[[]]]]));

// 10-masala
// function sumDigits(num) {
//   return String(num).split('').reduce((a, b) => a + +b, 0);
// }
// console.log(sumDigits(4567)); 
