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