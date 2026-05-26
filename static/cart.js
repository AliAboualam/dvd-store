//DOM elements
const searchInput = document.querySelector("#dvd-search");
const suggestionsContainer = document.querySelector('#dvd-suggestions');
const cartCounter = document.querySelector("#cart-count");
const cartButton = document.querySelector(".cart-link");
const searchButton = document.querySelector(".search-button")
//cart state
const cart = JSON.parse(localStorage.getItem("dvdCart")) || [];

//saves cart in local storage
//making it available after page refresh
function saveCart() {
    localStorage.setItem("dvdCart", JSON.stringify(cart));
}

//updating cart total
function updateCartCounter() {
    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    cartCounter.textContent = totalItems;
}

//executing counter update after every fresh
updateCartCounter();

//suggestions elements creation

async function searchMovies() {
    const query = searchInput.value.trim();

    if (!query) {
        suggestionsContainer.innerHTML = "";
        return;
    }
    //calling internal API for movies suggestions
    const response = await fetch(`api/search?title=${encodeURIComponent(query)}`);
    const data = await response.json();
    suggestionsContainer.innerHTML = "";

    const movies = data.Search || [];

    movies.forEach((movie) => {
        //starting quantity to be selected is 1, can be incremented
        let quantity = 1;

        //creation of html elements for movie posters
        const card = document.createElement("article");
        card.className = "dvd-card";

        const poster = document.createElement("img");
        poster.className = "dvd-poster";
        poster.src = movie.Poster !== "N/A" ? movie.Poster : "";
        poster.alt = `${movie.Title} poster`;

        const title = document.createElement("h3");
        title.className = "dvd-title";
        title.textContent = `${movie.Title} (${movie.Year})`;

        const actions = document.createElement("div");
        actions.className = "dvd-actions";

        const quantityControl = document.createElement("div");
        quantityControl.className = "quantity-control";

        const minusButton = document.createElement("button");
        minusButton.type = "button";
        minusButton.textContent = "-";

        const quantityDisplay = document.createElement("span");
        quantityDisplay.textContent = quantity;

        const plusButton = document.createElement("button");
        plusButton.type = "button";
        plusButton.textContent = "+";

        plusButton.addEventListener("click", () => {
            quantity += 1;
            quantityDisplay.textContent = quantity;
        });

        minusButton.addEventListener("click", () => {
            if (quantity > 1) {
                quantity -= 1;
                quantityDisplay.textContent = quantity;
            }
        });

        const addToCartButton = document.createElement("button");
        addToCartButton.type = "button";
        addToCartButton.textContent = "Add to cart";

        //saving item to local storage cart
        addToCartButton.addEventListener("click", () => {
            const existingItem = cart.find((item) => item.imdbID === movie.imdbID);
            if (existingItem) {
                existingItem.quantity += quantity;
            }
            else {
                const cartItem = {
                    title: movie.Title,
                    imdbID: movie.imdbID,
                    quantity: quantity
                };
                cart.push(cartItem)
            }
            console.log("current cart", cart)
            saveCart();
            updateCartCounter();
        });

        quantityControl.appendChild(minusButton);
        quantityControl.appendChild(quantityDisplay);
        quantityControl.appendChild(plusButton);

        actions.appendChild(quantityControl);
        actions.appendChild(addToCartButton);

        card.append(poster, title, actions);
        suggestionsContainer.appendChild(card);
    });
}


//making suggestions after 5 characters are entered
searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim();

    if (query.length < 5) {
        suggestionsContainer.innerHTML = "";
        return;
    }

    searchMovies();


});

//making suggestions after search button is pressed
searchButton.addEventListener("click", () => {
    searchMovies();
})

//making suggestions after enter is pressed
searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        searchButton.click();
    }
});

//upon clicking on cart icon, sent to checkout
//POST cart data to backend and goes to checkout page
cartButton.addEventListener("click", async (event) => {
    event.preventDefault();

    const cart = JSON.parse(localStorage.getItem("dvdCart")) || [];

    const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ cart: cart })
    });

    if (response.ok) {
        window.location.href = "/checkout";
    }
});

