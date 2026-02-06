const str = "JavaScript";
const result = str.slice(4);
console.log(result);

const file = "report.pdf";

const starts = file.startsWith("rep");
const ends = file.endsWith(".pdf");

console.log(starts, ends);

const text = "I like cats";
const insult = text.replace("cats", "dogs");

console.log(insult);

const fruits = "apple,banana,orange,apple";
const arr = fruits.split(",");

const count = arr.filter(item => item === "apple").length;

console.log(count);

const brr = "My phone number is 12345 and my code is 67890";
const numbers = brr.match(/\d+/g);

console.log(numbers);