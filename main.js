```
'use script';

let name = prompt(`Кодовое имя: `);
let time = +prompt(`Время действия доступа: `);
let accessToArchive = confirm('Требуется ли вам доступ к секретным архивам?');
let hashCode = ("name" + (time ** 3) ); 
alert = (`Пропуск успешно создан /n Время действия доступа ${time} ч. /n Доступ к архивам: ${accessToArchive} /n Ваш хеш-код безопасности: ${hashCode}`);
```