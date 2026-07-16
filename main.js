```
'use strict';

let name = prompt(`Кодовое имя: `);
let time = +prompt(`Время действия доступа: `);
let hours = (time * 24);
let accessToArchive = confirm('Требуется ли вам доступ к секретным архивам?');
let hashCode = (name + (time ** 3) ); 
alert(`Пропуск успешно создан \n Время действия доступа ${hours} ч. \n Доступ к архивам: ${accessToArchive} \n Ваш хеш-код безопасности: ${hashCode}`);
```
