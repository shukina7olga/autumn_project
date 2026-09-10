'use strict'

const title = document.getElementsByTagName('h1')[0];
const btnsCalc = document.getElementsByClassName('handler_btn');
const btnAdd = document.querySelector('.screen-btn');
const itemsPercent = document.querySelectorAll('.other-items.percent');
const itemsNumber = document.querySelectorAll('.other-items.number');
const inputRollback = document.querySelector('.rollback input[type=range]');
const valueRollback = document.querySelector('.rollback .range-value');
const totalInputs = document.getElementsByClassName('total-input');
let screens = document.querySelectorAll('.screen');

console.log(title);
console.log(btnsCalc);
console.log(itemsPercent);
console.log(itemsNumber);
console.log(inputRollback);
console.log(valueRollback);
for (let input of totalInputs) {
    console.log(input);  
}
console.log(screens);




// const costCalc = {
//     rollback: 20,
//     title: '',
//     screens: [],
//     screenPrice: 0,
//     adaptive: false,
//     allServicePrices: 0,
//     fullPrice: 0,
//     servicePercentPrice: 0,
//     services: {},

//     isString(str) {
//         const strTrimm = str.trim();
//         if (strTrimm === '') return false;
//         // ^ начало стр \d цифра от 0 до 9  + один или более  $ конец стр
//         return !(/^\d+$/.test(String(strTrimm))); // нашла на форуме такую регулярку
//     },

//     isNumber(num) {
//         return !isNaN(parseFloat(num)) && isFinite(num);
//     },

//     asking() {    
//         do {
//             this.title = prompt('Введите название проекта🐱‍👤', 'Котячий кото сайт');
//         } while (!this.isString(this.title));

//         for (let i = 0; i < 2; i++) {
//             let name = '';
//             do {
//                 name = prompt('Какие типы экранов нужно разработать?', 'большие');               
//             } while (!this.isString(name));
//             let price = 0;
            
//             do {
//                 price = +prompt('Сколько будет стоить данная работа?');
//             } while (!this.isNumber(price));       
            
//             this.screens.push({id: i, name: name, price: price}) // можно так сокра this.screens({id: i, name, price})
//         }

//         for (let i = 0; i < 2; i++) {
//             let name = '';
//             do {
//                 name = prompt('Какой доп тип услуги нужен?');
//             } while (!this.isString(name));

//             let price = 0;
//             do {
//                 price = +prompt('Сколько это будет стоить?');
//             } while (!this.isNumber(price));
            
//             // если два раза добавить одну услугу ([x]=50р, [x]=70р), то ,будет {x:70}. 
//             //нам надо  {x:50, x1:70}
//             // this.services[name] = +price; 
//             let key = name;
//             let counter = 1;
//             while (this.services.hasOwnProperty(key)) {
//                 counter++;
//                 key = name + counter;
//             }
//             this.services[key] = +price;
//         }
           
//         this.adaptive = confirm('Нужен ли адаптив на сайте?');
//     },

//     addPrices() {
//         // Посчитать свойство appData.screenPrice методом reduce - собирает все значения в одно       
//         // for (let screen of this.screens) {
//         //     this.screenPrice += screen.price;
//         // }

//         //перебираем массив screens sum-аккумулятор с нач знач 0
//         this.screenPrice = this.screens.reduce((sum, screen) => sum + screen.price, 0);

//         this.allServicePrices = 0;
//         for (let key in this.services) {
//             this.allServicePrices += this.services[key];
//         }
//     },

//     getFullPrice() {
//         this.fullPrice = parseFloat(this.screenPrice) + this.allServicePrices;
//         return this.fullPrice;
//     },

//     getServicePercentPrices() {
//         this.servicePercentPrice = Math.ceil(this.fullPrice - this.fullPrice * (this.rollback / 100));
//         return this.servicePercentPrice;
//     },

//     getTitle() {
//         const clear = this.title.trim();
//         this.title = clear ? clear[0].toUpperCase() + clear.slice(1).toLowerCase() : '';
//         return this.title;
//     },

//     getRollbackMessage(price) {
//         if (price >= 30000) return 'Даем скидку в 10%😊';
//         if (price >= 15000) return 'Даем скидку в 5%😁';
//         if (price >= 0) return 'Скидка не предусмотрена🤷‍♀️';
//         return 'Что-то пошло не так';
//     },

//     applyDiscount() {
//         if (this.fullPrice >= 30000) {
//             this.servicePercentPrice = Math.ceil(this.servicePercentPrice * 0.9);
//         } else if (this.fullPrice >= 15000) {
//             this.servicePercentPrice = Math.ceil(this.servicePercentPrice * 0.95);
//         }
//     },

//     showTypeOf(variable) {
//         console.log(variable, typeof variable);
//     },

//     logger() {
//         console.log(`fullPrice ${this.fullPrice}`);
//         console.log(this.screens);
//         console.log(this.services);
//         console.log(`Итоговая сумма ${this.servicePercentPrice}`);
//     },

//     start() {
//         this.asking();
//         this.addPrices();
//         this.getFullPrice();
//         this.getServicePercentPrices();
//         this.getTitle();
//         this.applyDiscount();

//         this.showTypeOf(this.title);
//         this.showTypeOf(this.screenPrice);
//         this.showTypeOf(this.adaptive);

//         this.logger();
//     }
// };

// costCalc.start();