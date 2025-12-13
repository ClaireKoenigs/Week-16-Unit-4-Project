function getId(id) {
    return document.getElementById(id);
}

let hamburger = getId("hamburger");
let nav = getId("nav");

if (hamburger != null) {
    hamburger.onclick = function () {
        if (nav.className.indexOf("open") > -1) {
            nav.className = nav.className.replace("open", "").trim();
            hamburger.className = hamburger.className.replace("open", "").trim();
        }
        else {
            nav.className += " open";
            hamburger.className += " open";
        }
    };
}

function getRecipes() {
    let saved = localStorage.getItem("recipes");

    if (saved === null) {
        return [];
    }

    return JSON.parse(saved);
}

function saveRecipes(list) {
    let text = JSON.stringify(list);
    localStorage.setItem("recipes", text);
}

function renderRecipes(ulId) {

    let ul = getId(ulId);
    if (ul == null) {
        return;
    }

    let recipes = getRecipes();

    ul.innerHTML = "";

    for (let i = 0; i < recipes.length; i++) {

        let r = recipes[i];

        let li = document.createElement("li");
        li.setAttribute("data-idx", i);
        li.className = "recipe-item";

        if (r.highlighted === true) {
            li.className += " highlighted";
        }

        let meta = document.createElement("div");
        meta.className = "meta";

        let title = document.createElement("span");
        title.className = "title";
        title.textContent = r.title;

        meta.appendChild(title);

        if (r.ingredients != "") {
            let small = document.createElement("small");
            small.className = "ingredients";
            small.textContent = r.ingredients;
            meta.appendChild(small);
        }

        li.appendChild(meta);
        ul.appendChild(li);
    }

    let empty = getId("no-recipes");
    if (empty != null && ulId === "recipe-list") {
        if (recipes.length === 0) {
            empty.style.display = "block";
        } else {
            empty.style.display = "none";
        }
    }

    ul.onclick = function (event) {

        let t = event.target;
        let node = t;

        while (node != null && node.tagName !== "LI") {
            node = node.parentNode;
        }

        if (node == null) {
            return;
        }

        let index = parseInt(node.getAttribute("data-idx"));
        let arr = getRecipes();

        if (arr[index].highlighted === true) {
            arr[index].highlighted = false;
        } else {
            arr[index].highlighted = true;
        }

        saveRecipes(arr);
        renderRecipes("recipe-list");
        renderRecipes("user-recipes");
    };
}

let recipeForm = getId("recipe-form");

if (recipeForm != null) {
    recipeForm.onsubmit = function (e) {
        e.preventDefault();

        let titleBox = getId("title");
        let ingBox = getId("ingredients");

        let title = "";
        let ingredients = "";

        if (titleBox != null) {
            title = titleBox.value.trim();
        }

        if (ingBox != null) {
            ingredients = ingBox.value.trim();
        }

        if (title === "") {
            return;
        }

        let list = getRecipes();
        list.unshift({
            title: title,
            ingredients: ingredients,
            highlighted: false
        });

        saveRecipes(list);

        renderRecipes("recipe-list");
        renderRecipes("user-recipes");

        recipeForm.reset();
    };
}

document.addEventListener("DOMContentLoaded", function () {
    renderRecipes("recipe-list");
    renderRecipes("user-recipes");
});
