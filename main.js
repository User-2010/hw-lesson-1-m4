
//1. Заглавная буква

// const text = (text) => { 
//    return text[0].toUpperCase() +
//     text.slice(1).toLowerCase();
// };

// console.log(text('пРИВЕТ мИР'));

//2. Обрезка пробелов

// const text2 = (text2) => {
//     return text2.trim();
// }

// console.log(text2(" Hello World "));


// 3. Сравнение без учёта регистра

// const text3 = (text1, text2) => {
//     return text1.toLowerCase() ===
//     text2.toLowerCase();
// }

// console.log(text3("Javascript", 
// "javascript"));

// 4. Повторение строки

// const text4 = (text4) => {
//     return text4.repeat(3)
// }

// console.log(text4("ba"));

// 5. Замена всех вхождений 

// const text5 = (text5) => {
//     return text5.split(".").join("!")
// }

// console.log(text5("Привет. Как дела."));

// 6. Первые и последние символы

// const text6 = (text6) => {
// if ( text6.length < 4) {
//     return "";
// }

// return text6.slice(0, 2) +
// text6.slice(-2);
// }

// console.log(text6("hello"));
// console.log(text6("hi"));


// 7. Палиндром?

// const text7 = (text7) =>{ 
//     return text7 ===
//      text7.split("").reverse().join("");
// }
// console.log(text7("level")); // true
// console.log(text7("java"));  // false

// 8. Извлечение домена из email

// const text8 = (text8) => {
//    return text8.slice(text8.indexOf("@") +
// 1); 

// }
// console.log(text8('user@example.com')); 

// 9. Цензура

// const text9 = (text9) => {
//   return  text9
//   .replaceAll("а", "*")
//   .replaceAll("е", "*")
//   .replaceAll("ё", "*")
//   .replaceAll("и", "*")
//   .replaceAll("о", "*")
//   .replaceAll("у", "*")
//   .replaceAll("ы", "*")
//   .replaceAll("э", "*")
//   .replaceAll("ю", "*")
//   .replaceAll("я", "*");
// }
// console.log(text9("привет"));

// 10. Инициалы

// const text10 = (text10) => {
//     return text10.split(" ").map(text =>
//         text[0]).join(".");

//     text10.trim();
// }

// console.log(text10("Иван Петров"));


// date


const date = new Date();
console.log(date.toLocaleDateString("en-US"));
document.write(date.toLocaleDateString("en-US"));
