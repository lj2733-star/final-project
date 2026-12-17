// Mobile Navigation
const menuButton = document.querySelector("#menu-button");
const menu = document.querySelector("#menu");

function toggleMenu() {
    menu.classList.toggle("open");
    const isOpen = menu.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
}
menuButton.addEventListener("click", toggleMenu);
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.classList.contains("open")) {
        toggleMenu();
        menuButton.focus();
    }
});

// Food Quiz
const quiz = document.querySelector("#quiz");

if (quiz) {
    const dishImage = document.querySelector("#dish-image");
    const dishName = document.querySelector("#dish-name");
    const dishChinese = document.querySelector("#dish-chinese");
    const dishDescription = document.querySelector("#dish-description");
    const dishLink = document.querySelector("#dish-link");
    const reason = document.querySelector("#reason");
    const randomButton = document.querySelector("#random");
    const resetButton = document.querySelector("#reset");
    const result = document.querySelector("#result");

    let currentIndex = -1;

    const dishes = [
        {
            id: "fish-ball",
            name: "Fuzhou Fish Balls",
            chinese: "鱼丸",
            alt: "Fish balls in a white bowl with scallions and a soup spoon",
            width: 640,
            height: 480,
            description: "The outside, made of fish, has a springy bite, and the center holds a little pocket of savory pork.",
            flavor: "savory",
            texture: "chewy",
            meal: "snack"
        },
        {
            id: "rouyan",
            name: "Rouyan – Pork Dumplings",
            chinese: "肉燕",
            alt: "A shallow bowl of folded rouyan dumplings with fresh herbs",
            width: 640,
            height: 480,
            description: "These small dumplings tuck savory pork inside delicate folds.",
            flavor: "savory",
            texture: "soft",
            meal: "snack"
        },
        {
            id: "oyster-cake",
            name: "Oyster Cakes",
            chinese: "海蛎饼",
            alt: "Three round, golden oyster cakes on a plate with a purple orchid",
            width: 640,
            height: 406,
            description: "A crisp shell gives way to oysters and vegetables.",
            flavor: "savory",
            texture: "crispy",
            meal: "snack"
        },
        {
            id: "dingbianhu",
            name: "Dingbianhu – Rice Flake Soup",
            chinese: "锅边糊",
            alt: "Soft folds of rice batter and shrimp in a green bowl of soup",
            width: 640,
            height: 427,
            description: "The rice sheets soften in a savory seafood broth (one of my favorite breakfast when I was in Fuzhou).",
            flavor: "savory",
            texture: "soft",
            meal: "snack"
        },
        {
            id: "lychee-pork",
            name: "Lychee Pork",
            chinese: "荔枝肉",
            alt: "Bite-sized pieces of fried pork coated in a glossy red sauce",
            width: 640,
            height: 427,
            description: "The tangy glaze and crisp edges give this dish a sweet and sour bite.",
            flavor: "sweet-sour",
            texture: "crispy",
            meal: "main"
        },
        {
            id: "buddha",
            name: "Buddha Jumps Over the Wall",
            chinese: "佛跳墙",
            alt: "A brown ceramic jar filled with a dark stew and mushrooms",
            width: 640,
            height: 461,
            description: "If you enjoy rich, savory flavors, this traditional Fuzhou delicacy combines tender seafood and meat in a slow-cooked broth.",
            flavor: "savory",
            texture: "soft",
            meal: "main"
        },
        {
            id: "banmian",
            name: "Peanut Butter Noodles",
            chinese: "拌面",
            alt: "Peanut noodles served alongside a bowl of bianrou dumpling soup",
            width: 640,
            height: 427,
            description: "A thick, nutty sauce clings to the chewy wheat noodles. A bowl of dumpling soup rounds out the meal.",
            flavor: "savory",
            texture: "chewy",
            meal: "main"
        },
        {
            id: "laohua",
            name: "Fuzhou Rice Vermicelli Soup",
            chinese: "捞化",
            alt: "Fine rice vermicelli in broth with scallions and slices of meat",
            width: 640,
            height: 478,
            description: "Delicate strands of rice vermicelli soak up the broth. Add your favorite toppings for a savory meal.",
            flavor: "savory",
            texture: "soft",
            meal: "main"
        },
        {
            id: "taro-paste",
            name: "Sweet Taro Paste",
            chinese: "芋泥",
            alt: "A bowl of smooth taro paste sprinkled with sesame seeds",
            width: 640,
            height: 658,
            description: "Steamed taro makes a dense, velvety dessert. It's a good choice for a smooth, sweet finish.",
            flavor: "sweet",
            texture: "soft",
            meal: "dessert"
        },
        {
            id: "peanut-soup",
            name: "Sweet Peanut Soup",
            chinese: "花生汤",
            alt: "A porcelain spoon lifting tender peanuts out of sweet peanut soup",
            width: 540,
            height: 540,
            description: "For a lighter dessert, try a spoonful of sweet broth with soft peanuts that almost melt as you eat them.",
            flavor: "sweet",
            texture: "soft",
            meal: "dessert"
        }
    ];

    function showDish(index, heading) {
        const dish = dishes[index];
        currentIndex = index;
        dishImage.srcset = "images/" + dish.id + "@2x.jpg 2x";
        dishImage.src = "images/" + dish.id + ".jpg";
        dishImage.alt = dish.alt;
        dishImage.width = dish.width;
        dishImage.height = dish.height;
        dishName.textContent = dish.name;
        dishChinese.textContent = dish.chinese;
        dishDescription.textContent = dish.description;
        dishLink.href = "food.html#" + dish.id;
        reason.textContent = heading;
        result.hidden = false;
        result.focus();
    }

    function findDish(event) {
        event.preventDefault();
        const flavor = quiz.querySelector('input[name="flavor"]:checked').value;
        const texture = quiz.querySelector('input[name="texture"]:checked').value;
        const meal = quiz.querySelector('input[name="meal"]:checked').value;

        let highestScore = -1;
        let matches = [];

        for (let i = 0; i < dishes.length; i++) {
            let score = 0;

            if (dishes[i].flavor === flavor) {
                score += 2;
            }
            if (dishes[i].texture === texture) {
                score += 1;
            }
            if (dishes[i].meal === meal) {
                score += 4;
            }

            if (score > highestScore) {
                highestScore = score;
                matches = [i];
            } else if (score === highestScore) {
                matches.push(i);
            }
        }

        const choice = Math.floor(Math.random() * matches.length);
        showDish(matches[choice], "Why we picked this for you");
    }

    // Skip the current dish when picking another one.
    function randomDish() {
        let choices = [];
        for (let i = 0; i < dishes.length; i++) {
            if (i !== currentIndex) {
                choices.push(i);
            }
        }
        const choice = Math.floor(Math.random() * choices.length);
        showDish(choices[choice], "About this surprise pick");
    }

    function resetQuiz() {
        quiz.reset();
        currentIndex = -1;
        result.hidden = true;
        quiz.querySelector("input").focus();
    }

    quiz.addEventListener("submit", findDish);
    randomButton.addEventListener("click", randomDish);
    resetButton.addEventListener("click", resetQuiz);
}