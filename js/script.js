'use strict'

const title = document.getElementsByTagName('h1')[0];
const btnStart = document.getElementsByClassName('handler_btn')[0];
const btnAdd = document.querySelector('.screen-btn');
const itemsPercent = document.querySelectorAll('.other-items.percent');
const itemsNumber = document.querySelectorAll('.other-items.number');
const inputRollback = document.querySelector('.rollback input[type=range]');
const valueRollback = document.querySelector('.rollback .range-value');
const totalInputs = document.getElementsByClassName('total-input');

const total = document.getElementsByClassName('total-input')[0];
const totalCount = document.getElementsByClassName('total-input')[1];
const totalCountOther = document.getElementsByClassName('total-input')[2];
const fullTotalCount = document.getElementsByClassName('total-input')[3];
const totalCountRollback = document.getElementsByClassName('total-input')[4];

const btnReset = document.getElementById('reset');

let screens = document.querySelectorAll('.screen');


const costCalc = {
    rollback: 0,
    title: '',
    screens: [],
    screenPrice: 0,
    adaptive: false,
    allServicePrices: 0,
    fullPrice: 0,
    servicePercentPrice: 0,
    serviceNumberPrice: 0,
    servicesPercent: {},
    servicesNumber: {},
    services: {},
    init() {
        this.addTitle();
        btnStart.addEventListener('click', this.start.bind(this));
        btnAdd.addEventListener('click', this.addScreenBlock.bind(this));
        inputRollback.addEventListener('input', this.updateRollback.bind(this));
        btnReset.addEventListener('click', this.reset.bind(this));
    },

    disableInputs() {
        document.querySelectorAll('input[type=text], select').forEach((el) => {
            el.disabled = true;
        });

        btnStart.style.display = 'none';
        btnReset.style.display = 'block';
    },

    updateRollback() {
        const value = +inputRollback.value;
        valueRollback.textContent = value + '%';
        this.rollback = value;
    },

    addTitle() {
        document.title = title.textContent;
    },

    start() {
        if (this.validateScreens()) {
            this.addScreens();
            this.addServices();
            this.addPrices();
            this.showResult();
            this.disableInputs();          
        }
    },

    reset() {
        document.querySelectorAll('input[type=text], select').forEach((el) => {
            el.disabled = false;
        });
    
        document.querySelectorAll('.screen input[type=text], .other-items input[type=text]').forEach((el) => {
            el.value = '';
        });
    
        document.querySelectorAll('select').forEach((el) => {
            el.selectedIndex = 0;
        });
    
        document.querySelectorAll('input[type=checkbox]').forEach((el) => {
            el.checked = false;
        });
    
        inputRollback.value = 0;
        valueRollback.textContent = '0%';

        const allScreens = document.querySelectorAll('.screen');
        for (let i = 1; i < allScreens.length; i++) {
            allScreens[i].remove();
        }
    
        this.rollback = 0;
        this.screens = [];
        this.screenPrice = 0;
        this.fullPrice = 0;
        this.serviceNumberPrice = 0;
        this.servicesPercent = {};
        this.servicesNumber = {};
        this.screenCount = 0;
        this.rollbackPrice = 0;
    
        total.value = 0;
        totalCount.value = 0;
        totalCountOther.value = 0;
        fullTotalCount.value = 0;
        totalCountRollback.value = 0;
    
        btnStart.style.display = 'block';
        btnReset.style.display = 'none';
    },

    validateScreens() {
        screens = document.querySelectorAll('.screen');
        let isValid = true;
    
        screens.forEach((screen) => {
            const select = screen.querySelector('select');
            const input = screen.querySelector('input');
    
            if (select.value === '' || input.value.trim() === '') {
                isValid = false;
            }
        });
    
        if (!isValid) {
            alert('Заполните все блоки с типом экранов');
        }
    
        return isValid;
    },

    showResult() {
        total.value = this.screenPrice;
        totalCountOther.value = this.fullPrice - this.screenPrice;
        fullTotalCount.value = this.fullPrice;
        totalCountRollback.value = this.rollbackPrice;
        totalCount.value = this.screenCount;
    },

    addScreens() {
        screens = document.querySelectorAll('.screen');
        screens.forEach((screen, index) => {
            const select = screen.querySelector('select');
            const input = screen.querySelector('input');
            const selectName = select.options[select.selectedIndex].textContent;
            
            this.screens.push({
                id: index,
                name: selectName,
                price: +select.value * +input.value,
                count: +input.value
            })
        })

        console.log(this.screens);
    },

    addServices() {
        itemsPercent.forEach((item) => {
            const check = item.querySelector('input[type=checkbox]');
            const label = item.querySelector('label');
            const input = item.querySelector('input[type=text]');

            if(check.checked) {
                this.servicesPercent[label.textContent] = +input.value;
            }
        })

        itemsNumber.forEach((item) => {
            const check = item.querySelector('input[type=checkbox]');
            const label = item.querySelector('label');
            const input = item.querySelector('input[type=text]');

            if(check.checked) {
                this.servicesNumber[label.textContent] = +input.value;
            }
        })
    },

    addScreenBlock() {
        const cloneScreen = screens[0].cloneNode(true); //копируем элемент
        
        screens[screens.length - 1].after(cloneScreen);
    },

    addPrices() {
        this.screenPrice = this.screens.reduce((sum, screen) => sum + screen.price, 0);

        //всего экранов
        this.screenCount = this.screens.reduce((sum, screen) => sum + screen.count, 0);

        this.serviceNumberPrice = 0;
        for (let key in this.servicesNumber) {
            this.serviceNumberPrice += this.servicesNumber[key];
        }

        let percentSum = 0;
        for (let key in this.servicesPercent) {
            percentSum += this.screenPrice * (this.servicesPercent[key] / 100);
        }

        this.fullPrice = this.screenPrice + percentSum + this.serviceNumberPrice;

        //с учетом отката из getServicePercentPrices
        this.rollbackPrice = Math.ceil(this.fullPrice - this.fullPrice * (this.rollback / 100));
    },

    logger() {
        
    },
};

costCalc.init();