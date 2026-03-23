# 4WEB

Запуск рішень:
Відкрити термінал у папці з файлами проєкту і запустити потрібний файл командою: node <назва_файлу>.js <порт>
Приклад: node time_route.js 3000
Перевірити роботу через браузер або curl: http://localhost:3000 або curl http://localhost:3000/<route>

Виконані вправи
1. Root Route

Файл: root_route.js
Маршрут: /
Повертає текстове повідомлення.

2. Time Route

Файл: time_route.js
Маршрут: /time
Повертає поточний час у форматі JSON.

3. Echo Route

Файл: echo_route.js
Маршрут: /echo?msg=...
Повертає значення параметра msg.

4. Sum Route

Файл: sum_route.js
Маршрут: /sum?a=<number>&b=<number>
Повертає суму двох чисел або повідомлення про помилку.

5. Not Found Route

Файл: not_found_route.js
Обробляє невідомі маршрути та повертає помилку 404.
