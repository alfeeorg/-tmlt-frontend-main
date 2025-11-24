export default function fakeDate() {
    const date = new Date();

    // Получаем текущее время в московском часовом поясе
    const currentHour = date.toLocaleString('en-US', { hour: 'numeric', hour12: false, timeZone: 'Europe/Moscow' });

    // Если текущее время до 13:00, отнимаем один день
    if (currentHour < 13) {
        date.setDate(date.getDate() - 1);
    }

    const day = date.toLocaleDateString('ru-RU', { day: '2-digit' });
    const month = date.toLocaleDateString('ru-RU', { month: '2-digit' });
    const year = date.toLocaleDateString('ru-RU', { year: 'numeric' });

    // Форматируем дату в виде "день.месяц.год"
    const formattedDate = `${day}.${month}.${year}`;

    return formattedDate;
}
