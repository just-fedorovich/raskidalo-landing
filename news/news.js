{
  const $ = (id) => document.getElementById(id);

  // Кнопки повторяют меню бота (src/keyboards.py) до и после выпуска. "!" — во всю ширину.
  const MENUS = [
    ["!🗺 Карта своих", "!✈️ Еду в город", "!📍 Обновить город", "➕ Добавить друга", "🤝 Мои друзья",
      "🔍 Найти друга", "👥 Друзья в городе", "📨 Позвать друга", "👥 Кто из чата", "!⚙️ Настройки", "!💬 Написать автору"],
    ["!🗺 Карта своих", "👥 Друзья", "📨 Позвать друга", "✈️ Еду в город", "📍 Мой город", "!⚙️ Настройки"],
  ];
  const tabs = [...$("diet").querySelectorAll("button")];
  tabs.forEach((tab, i) =>
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.setAttribute("aria-pressed", t === tab));
      $("kb").replaceChildren(
        ...MENUS[i].map((text, n) => {
          const key = document.createElement("span");
          key.className = text[0] === "!" ? "full" : "";
          key.textContent = text.replace("!", "");
          key.style.animationDelay = `${n * 30}ms`;
          return key;
        })
      );
    })
  );

  // Перекличка: ответ приходит в личный чат с ботом.
  $("here").addEventListener("click", () => {
    const box = document.createElement("div");
    box.className = "reply";
    box.innerHTML = '<small>А это уже в личке с ботом:</small><div class="note"><p></p></div>';
    box.querySelector("p").textContent =
      "✋ Отметил тебя. Из этого чата уже здесь — 3:\n• Аня\n• Костя — уже друзья\n• Тимур\n\nДобавь своих. Города увидите, когда человек подтвердит дружбу.";
    $("roll-answer").replaceChildren(box);
  });

  $("tear").addEventListener("click", () => {
    const torn = $("ticket").classList.toggle("torn");
    $("tear").setAttribute("aria-pressed", torn);
    $("tear").textContent = torn ? "Приклеить, пока никто не видел" : "Оторвать корешок";
  });

  $("still").addEventListener("click", () => {
    const done = document.createElement("p");
    done.className = "reply";
    done.textContent = "✅ Отметил: Хайфа, Израиль.";
    $("check").replaceChildren(done);
  });
}
