const clearButton = document.querySelector(".clear-button");

clearButton.addEventListener("click", () => {
    localStorage.removeItem("dvdCart");
    window.location.href = "/";
});