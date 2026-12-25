const terms = [
    {
        title: "Принцип наименьших привилегий",
        description: "Пользователю или программе дают только те права, которые нужны для выполнения их задач"
    },
    {
        title: "Аутентификация",
        description: "Проверка того, что пользователь действительно тот, за кого себя выдаёт"
    },
    {
        title: "Авторизация",
        description: "Определение того, какие действия разрешены пользователю"
    },
    {
        title: "Шифрование",
        description: "Обратимое преобразование информации в нечитаемый вид с помощью алгоритма и специального ключа, чтобы прочитать её мог только обладатель нужного ключа"
    },
    {
        title: "Резервное копирование",
        description: "Создание отдельной копии данных, чтобы восстановить их при удалении, сбое или поломке устройства"
    },
    {
        title: "Фишинг",
        description: "Один из самых распространённых способов, с помощью которых киберпреступники получают доступ к аккаунтам и персональным данным"
    },
];

const termTitle = document.querySelector(".note-term")
const termDescription = document.querySelector(".note-description")
const termButton = document.querySelector(".note-button")


function showRandomTerm() {
    const availableTerms = terms.filter(function(term){
        return term.title !== termTitle.textContent;
    });
   
    if (availableTerms.length === 0){
        return;
    }

    const randomIndex = Math.floor(
        Math.random() * availableTerms.length
    );

    const selectedTerm = availableTerms[randomIndex];

    termTitle.textContent = selectedTerm.title;
    termDescription.textContent = selectedTerm.description;
}

if (termTitle && termDescription && termButton) {
    termButton.addEventListener("click", showRandomTerm);

    showRandomTerm();
}

const themeButton = document.querySelector(".theme-button")
const rootElement = document.documentElement;

function applyTheme(theme) {
    rootElement.dataset.theme = theme;

    if (themeButton) {
        if (theme === "dark") {
            themeButton.textContent = "Светлая тема";
        } else {
            themeButton.textContent = "Тёмная тема"
        }
    }
}

let savedTheme = null;

try {
    savedTheme = localStorage.getItem("theme");
} catch(error){
    console.warn("Не удалось изменить тему.", error)
}

if (savedTheme === "dark") {
    applyTheme("dark");
}else{
    applyTheme("light")
}


if (themeButton) {
    themeButton.addEventListener("click", function () {
        let nextTheme;

        if (rootElement.dataset.theme === "dark") {
            nextTheme = "light";
        } else {
            nextTheme = "dark";
        }

        applyTheme(nextTheme);

        try {
            localStorage.setItem("theme", nextTheme);
        } catch (error) {
            console.warn("Не удалось сохранить тему.", error);
        }
    });
}

const articleSearch = document.querySelector("#article-search");
const articleList = document.querySelector("#all-articles");
const searchStatus = document.querySelector(".search-status");

if (articleSearch && articleList && searchStatus) {
    const articleItems = articleList.querySelectorAll(".article-item");

    function filterArticles() {
        const query = articleSearch.value.trim().toLowerCase();

        let visibleCount = 0;

        articleItems.forEach(function (item) {
            const text = item.textContent
                .replace(/\s+/g, " ")
                .toLowerCase();

            const matches = text.includes(query);

            item.hidden = !matches;

            if (matches) {
                visibleCount += 1;
            }
        });

        if (visibleCount === 0) {
            searchStatus.textContent =
                "Ничего не найдено. Попробуй другое слово.";
        } else {
            searchStatus.textContent =
                `Показано статей: ${visibleCount} из ${articleItems.length}`;
        }
    }

    articleSearch.addEventListener("input", filterArticles);

    filterArticles();
}


// защита от копирования
const ProtectedBlocks = document.querySelectorAll("[data-no-copy]");

document.addEventListener("copy", function(event){
    const selection = window.getSelection();

    if (!selection || selection.rangeCount === 0){
        return;
    }

    for (let i = 0; i < selection.rangeCount; i++){
        const range = selection.getRangeAt(i);

        for (const block of ProtectedBlocks){
            if(range.intersectsNode(block)){
                event.preventDefault();
                return;
            }
        }
    }
});

document.querySelectorAll(".metrika-informer img").forEach(function (image) {
    function hideUnavailableInformer() {
        image.hidden = true;
    }
    image.addEventListener("error", hideUnavailableInformer);
    if (image.complete && image.naturalWidth === 0) {
        hideUnavailableInformer();
    }
});
