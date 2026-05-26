## Stack: 
Python + Flask and standard HTML/CSS/JS

## System Logic:
1- user makes movie search -> Omdb API called via internal API route
2- cart object stores DVD information as json items in array in 
local storage
3- dvd quantity is updated if it already exists in cart
4- upon click on cart icon: 
-- POST method to flask to recieve cart data in backend
-- Flask stores it in session
-- Redirects to checkout page with total
5- upon click on clear button, cart is cleared and back to landing page
