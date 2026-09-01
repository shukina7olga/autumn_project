let title = 'autumn_project',
    screens = 'Простые, Сложные, Интерактивные',
    screenPrice = 100705.99,
    rollback = 55,
    fullPrice = 500000,
    adaptive = true;


 console.log(typeof title); 
 console.log(typeof fullPrice); 
 console.log(typeof adaptive); 
 console.log(screens.length);
 console.log(`Стоимость верстки экранов ${screenPrice} руб.\nСтоимость разработки ${fullPrice} руб.`);
 console.log(screens.toLowerCase().split(','));
 console.log(`Откат посреднику ${Math.round(fullPrice*(rollback/100))} руб.`);

