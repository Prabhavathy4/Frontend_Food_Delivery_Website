const menuItems = [
    { name: "Butter Chicken", cuisine: "indian", img: "butter-chicken.jpg" },
    { name: "Paneer Tikka", cuisine: "indian", img: "paneer-tikka.jpg" },
    { name: "Chow Mein", cuisine: "chinese", img: "chow-mein.jpg" },
    { name: "Spring Rolls", cuisine: "chinese", img: "spring-rolls.jpg" },
    { name: "Margherita Pizza", cuisine: "italian", img: "margherita.jpg" },
    { name: "Pasta Alfredo", cuisine: "italian", img: "pasta-alfredo.jpg" }
];

function filterMenu(cuisine) {
    const menuContainer = document.getElementById("menu-container");
    menuContainer.innerHTML = "";

    let filteredItems = menuItems.filter(item => cuisine === "all" || item.cuisine === cuisine);

    filteredItems.forEach(item => {
        const menuItem = document.createElement("div");
        menuItem.classList.add("menu-item");

        menuItem.innerHTML = `
            <img src="images/${item.img}" alt="${item.name}">
            <h3>${item.name}</h3>
            <button class="order-btn" onclick="placeOrder('${item.name}')">Order</button>
        `;

        menuContainer.appendChild(menuItem);
    });
}

function placeOrder(itemName) {
    alert(`You have ordered: ${itemName}`);
}

// Load all menu items by default
document.addEventListener("DOMContentLoaded", () => filterMenu("all"));
