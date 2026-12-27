{
  const $ = (id) => document.getElementById(id);

  // Группа кнопок: нажата одна, остальные отжаты.
  const pickOne = (box, onPick) => {
    const buttons = [...box.querySelectorAll("button")];
    buttons.forEach((button, i) =>
      button.addEventListener("click", () => {
        buttons.forEach((b) => b.setAttribute("aria-pressed", b === button));
        onPick(i, button);
      })
    );
  };

  // Первый экран: собрать всех в одном городе и раскидать обратно.
  $("gather").addEventListener("click", () => {
    const together = $("stage").classList.toggle("together");
    $("sign").setAttribute("aria-hidden", !together);
    $("gather").setAttribute("aria-pressed", together);
    $("gather").textContent = together ? "Раскидать обратно" : "Собрать всех";
  });

  // Ответы повторяют тексты бота (src/handlers/trips.py, trip_report).
  const FRIENDS_ONLY = "Поездку видят только взаимные друзья. Если кто-то добавится, скажу.";
  const TRIPS = [
    {
      city: "Тбилиси", country: "Грузия", when: "03.01 – 07.01", days: 5, km: "1 315 км",
      answer: $("answer").textContent,
    },
    {
      city: "Стамбул", country: "Турция", when: "14.02 – 16.02", days: 3, km: "1 057 км",
      answer: `✈️ Стамбул, Турция, 14–16 февраля\n\n🏙 Уже там:\n• Катя — ⏱ обновлено 5 дней назад\n\n${FRIENDS_ONLY}`,
    },
    {
      city: "Белград", country: "Сербия", when: "20.02 – 01.03", days: 10, km: "1 827 км",
      answer: `✈️ Белград, Сербия, 20 февраля – 1 марта\n\n🚗 Рядом:\n• Игорь — Нови-Сад, 70 км, ⏱ обновлено 3 дня назад\n\n${FRIENDS_ONLY}`,
    },
  ];
  pickOne($("try"), (i, button) => {
    $("ask").textContent = button.textContent;
    for (const key of ["city", "country", "when", "days", "km", "answer"]) {
      $(key).textContent = TRIPS[i][key];
    }
  });

  // Настройка «Что именно видно».
  const SEEN = ["Хайфа, Израиль", "Израиль", "Ничего"];
  pickOne($("seg"), (i) => {
    $("seen").textContent = SEEN[i];
    $("seen").closest(".seen").classList.toggle("off", i === 2);
  });
}
