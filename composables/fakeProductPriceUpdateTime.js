// Стартовая дата и время для отсчета (например, 1 января 2024 года в 08:00)
// const startDate = new Date('2024-01-01T08:00:00+03:00') 

// // Функция для вычисления разницы в минутах между двумя датами
// const differenceInMinutes = (date1, date2) => {
//   const diffTime = Math.abs(date2 - date1)
//   return Math.floor(diffTime / (1000 * 60)) // Получаем разницу в минутах
// }

// // Функция для генерации времени обновления
// const generateUpdateTime = () => {
//   const currentDate = new Date()

//   // Вычисляем разницу в минутах от стартовой даты
//   const minutesDifference = differenceInMinutes(startDate, currentDate)

//   // Настраиваем промежутки для обновления времени (например, обновление каждые 2 часа)
//   const intervalInMinutes = 2 * 60 // 2 часа = 120 минут

//   // Вычисляем, сколько полных интервалов прошло с момента старта
//   const intervalsPassed = Math.floor(minutesDifference / intervalInMinutes)

//   // Ограничиваем время в пределах с 08:00 до 17:00
//   const startHour = 8
//   const endHour = 17
//   const hoursPerDay = endHour - startHour // Часы рабочего дня

//   // Рассчитываем количество полных дней и оставшиеся интервалы в пределах текущего дня
//   const daysPassed = Math.floor(intervalsPassed / hoursPerDay)
//   const remainingIntervals = intervalsPassed % hoursPerDay

//   // Вычисляем часы обновления (в пределах от 08:00 до 17:00)
//   const updateHour = startHour + remainingIntervals

//   // Генерируем минуты как фиксированное значение в интервале (например, 00 или 30 минут)
//   const updateMinutes = (intervalsPassed % 2 === 0) ? '00' : '30' // Каждые полчаса меняем минуты

//   // Определяем день: "сегодня" или "вчера"
//   let dayText = 'сегодня'
//   const now = new Date()

//   // Если текущее время после полуночи и до 08:00, и время меньше 17:00, выводим "вчера"
//   if (now.getHours() < startHour && updateHour < endHour) {
//     dayText = 'вчера'
//   }

//   // Форматируем часы и минуты для вывода
//   const formattedHour = updateHour.toString().padStart(2, '0')
//   const formattedMinute = updateMinutes.toString().padStart(2, '0')

//   return `Обновлено ${dayText} в ${formattedHour}:${formattedMinute}. Цена актуальна.`
// }

// // Функция для обновления строки с временем обновления
// export const useFakeProductPriceUpdateTime = () => {
//   // Создаем реактивную переменную для строки с обновлением
//   const updateTime = ref(generateUpdateTime())

//   return {
//     updateTime
//   }
// }


// // Стартовая дата и время для отсчета
// const startDate = new Date('2024-01-01T08:00:00+03:00') // Старт с 8 утра 1 января 2024

// // Функция для вычисления разницы в часах между двумя датами
// const differenceInHours = (date1, date2) => {
//   const diffTime = Math.abs(date2 - date1)
//   return Math.floor(diffTime / (1000 * 60 * 60))
// }

// // Функция для генерации случайных минут (от 0 до 59)
// const getRandomMinutes = () => {
//   return Math.floor(Math.random() * 60) // Рандомные минуты
// }

// // Функция для генерации времени обновления
// const generateUpdateTime = () => {
//   const currentDate = new Date()

//   // Вычисляем разницу в часах от стартовой даты
//   const hoursDifference = differenceInHours(startDate, currentDate)

//   // Время должно обновляться в пределах от 08:00 до 17:00
//   const startHour = 8
//   const endHour = 17

//   // Рассчитываем количество полных циклов дня (с 8 до 17 часов — это 9 часов в день)
//   const hoursPerDay = endHour - startHour
//   const daysPassed = Math.floor(hoursDifference / hoursPerDay)
//   const remainingHours = hoursDifference % hoursPerDay

//   // Вычисляем время обновления (в пределах от 08:00 до 17:00)
//   const updateHour = startHour + remainingHours

//   // Генерируем случайные минуты
//   const updateMinutes = getRandomMinutes()

//   // Определяем день: "сегодня" или "вчера"
//   let dayText = 'сегодня'
//   const now = new Date()

//   // Если текущее время после полуночи и до 08:00, а последнее обновление было до 17:00, выводим "вчера"
//   if (now.getHours() < startHour && updateHour < endHour) {
//     dayText = 'вчера'
//   }

//   // Форматируем часы и минуты для вывода
//   const formattedHour = updateHour.toString().padStart(2, '0')
//   const formattedMinute = updateMinutes.toString().padStart(2, '0') // Рандомные минуты

//   return `Обновлено ${dayText} в ${formattedHour}:${formattedMinute}. Цена актуальна.`
// }

// // Функция для обновления строки с временем обновления
// export const useFakeProductPriceUpdateTime = () => {
//   // Создаем реактивную переменную для строки с обновлением
//   const updateTime = ref(generateUpdateTime())

//   return {
//     updateTime
//   }
// }