let compliments = [
    "С 8 марта! Здоровья, счастья, любви",
    "С 8 Марта! Весеннего настроения, цветов, улыбок и счастья каждый день! 💐",
    "Поздравляю! Пусть жизнь будет яркой, как весенний букет, и сладкой, как любимые конфеты! 🌸"
]

function generate(){
    let compliment = compliments[Math.floor(Math.random() * compliments.length)];
    document.getElementById("output").innerText = compliment;
}