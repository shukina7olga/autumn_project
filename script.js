'use strict'

let title = prompt('Введите название проекта🐱‍👤'),
    screens = prompt('Какие типы экранов нужно разработать?','Простые, Сложные, Интерактивные'),
    screenPrice = parseInt(prompt('Сколько будет стоить данная работа?')),
    adaptive = confirm('Нужен ли адаптив на сайте?'),
    service1 = prompt('Какой дополнительный тип услуги нужен?'),
    servicePrice1 = parseInt(prompt('Сколько это будет стоить?')),
    service2 = prompt('Какой дополнительный тип услуги нужен?'),
    servicePrice2 = parseInt(prompt('Сколько это будет стоить?')),
    fullPrice = screenPrice + servicePrice1 + servicePrice2,
    rollback = 20,
    servicePercentPrice = Math.ceil(fullPrice - fullPrice*(rollback/100));

if(fullPrice >= 30000) {
    servicePercentPrice -= Math.ceil(servicePercentPrice*0.1);
    console.log('Даем скидку в 10%😊');
} else if(fullPrice >= 15000 && fullPrice < 30000) {
    servicePercentPrice -= Math.ceil(servicePercentPrice*0.05);
    console.log('Даем скидку в 5%😁');
} else if(fullPrice < 15000 && fullPrice >= 0) {
    console.log('Скидка не предусмотрена🤷‍♀️');
} else if(fullPrice < 0) {
    console.log('Что-то пошло не так');
}

console.log(`итоговая сумма ${servicePercentPrice}`); 
// console.log(typeof title); 
// console.log(typeof fullPrice); 
// console.log(typeof adaptive); 
// console.log(screens.length);
// console.log(`Стоимость верстки экранов ${screenPrice} руб.\nСтоимость разработки ${fullPrice} руб.`);
// console.log(screens.toLowerCase().split(','));
// console.log(`Откат посреднику ${Math.round(fullPrice*(rollback/100))} руб.`);

