'use strict'

const costCalc = {
    rollback: 20,
    title: '',
    screens: '',
    screenPrice: 0,
    adaptive: false,
    allServicePrices: 0,
    fullPrice: 0,
    servicePercentPrice: 0,

    isNumber(num) {
        return !isNaN(parseFloat(num)) && isFinite(num);
    },

    asking() {
        this.title = prompt('Введите название проекта🐱‍👤');
        this.screens = prompt('Какие типы экранов нужно разработать?', 'Простые, Сложные, Интерактивные');
        
        do {
            this.screenPrice = prompt('Сколько будет стоить данная работа?');
        } while (!this.isNumber(this.screenPrice));

        this.adaptive = confirm('Нужен ли адаптив на сайте?');
    },

    getAllServicePrices() {
        let sum = 0;
        for (let i = 0; i < 2; i++) {
            prompt(i === 0 ? 'Какой доп тип услуги нужен?' : 'Какой доп тип услуги нужен?');
            let price;
            do {
                price = prompt('Сколько это будет стоить?');
            } while (!this.isNumber(price));
            sum += parseFloat(price);
        }
        this.allServicePrices = sum;
        return sum;
    },

    getFullPrice() {
        this.fullPrice = parseFloat(this.screenPrice) + this.allServicePrices;
        return this.fullPrice;
    },

    getServicePercentPrices() {
        this.servicePercentPrice = Math.ceil(this.fullPrice - this.fullPrice * (this.rollback / 100));
        return this.servicePercentPrice;
    },

    getTitle() {
        const clear = this.title.trim();
        this.title = clear ? clear[0].toUpperCase() + clear.slice(1).toLowerCase() : '';
        return this.title;
    },

    getRollbackMessage(price) {
        if (price >= 30000) return 'Даем скидку в 10%😊';
        if (price >= 15000) return 'Даем скидку в 5%😁';
        if (price >= 0) return 'Скидка не предусмотрена🤷‍♀️';
        return 'Что-то пошло не так';
    },

    applyDiscount() {
        if (this.fullPrice >= 30000) {
            this.servicePercentPrice = Math.ceil(this.servicePercentPrice * 0.9);
        } else if (this.fullPrice >= 15000) {
            this.servicePercentPrice = Math.ceil(this.servicePercentPrice * 0.95);
        }
    },

    showTypeOf(variable) {
        console.log(variable, typeof variable);
    },

    logger() {

        for (let key in this) {
            if (this.hasOwnProperty(key)) {
                const value = this[key];
                const type = typeof value;
                
                if (type === 'function') {
                    console.log(`Метод: ${key}()`);
                } else {
                    console.log(`Свойство: ${key} = ${value}`);
                }
            }
        }

        console.log('allServicePrices', this.allServicePrices);
        console.log(this.getRollbackMessage(this.fullPrice));
        console.log(this.screens.toLowerCase().split(','));
        console.log(`Итоговая сумма ${this.servicePercentPrice}`);
    },

    start() {
        this.asking();
        this.getAllServicePrices();
        this.getFullPrice();
        this.getServicePercentPrices();
        this.getTitle();
        this.applyDiscount();

        this.showTypeOf(this.title);
        this.showTypeOf(this.screenPrice);
        this.showTypeOf(this.adaptive);

        this.logger();
    }
};

costCalc.start();