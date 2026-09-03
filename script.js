'use strict'


const getAllServicePrices = function() {
    return servicePrice1 + servicePrice2;
};

function getFullPrice() {
    return screenPrice + allServicePrices;
}

function getTitle(title) {
    const clearTitle = title.trim();
    return clearTitle[0].toUpperCase() + clearTitle.slice(1).toLowerCase();
}

function getServicePercentPrices(rollback, price) {
    return Math.ceil(price - price*(rollback/100));
}

const showTypeOf = function(variable) {
    console.log(variable, typeof variable);
}

const getRollbackMessage = function(price) {
    if(price >= 30000) {
        return 'Даем скидку в 10%😊';
    } else if(price >= 15000 && price < 30000) {
        return 'Даем скидку в 5%😁';
    } else if(price < 15000 && price >= 0) {
        return 'Скидка не предусмотрена🤷‍♀️';
    } else if(price < 0) {
        return 'Что-то пошло не так';
    }
}

const titleNew = prompt('Введите название проекта🐱‍👤');
const title = getTitle(titleNew);
const screens = prompt('Какие типы экранов нужно разработать?','Простые, Сложные, Интерактивные');
const screenPrice = parseInt(prompt('Сколько будет стоить данная работа?'));
const adaptive = confirm('Нужен ли адаптив на сайте?');
const service1 = prompt('Какой дополнительный тип услуги нужен?');
const servicePrice1 = parseInt(prompt('Сколько это будет стоить?'));
const service2 = prompt('Какой дополнительный тип услуги нужен?');
const servicePrice2 = parseInt(prompt('Сколько это будет стоить?'));

const allServicePrices = getAllServicePrices();
let fullPrice = getFullPrice();
const rollback = 20;
let servicePercentPrice = getServicePercentPrices(rollback, fullPrice);

if (fullPrice >= 30000) {
    servicePercentPrice -= Math.ceil(servicePercentPrice * 0.1);
} else if (fullPrice >= 15000 && fullPrice < 30000) {
    servicePercentPrice -= Math.ceil(servicePercentPrice * 0.05);
}

showTypeOf(title);
showTypeOf(screenPrice);
showTypeOf(adaptive);

console.log(screens.toLowerCase().split(','));
console.log(getRollbackMessage(fullPrice))
console.log(`итоговая сумма ${servicePercentPrice}`); 

