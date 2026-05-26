import os 
import requests

from flask import Flask, render_template, request, jsonify, session


app = Flask(__name__)

# Secret key necessary for flask to sign session cookies
app.secret_key = os.environ.get("SECRET_KEY", "dev-secret-key")

with open('api_key.txt') as f:
    api_key = f.read().strip()

# Landing page
@app.route("/")
def landing_page():
    return render_template('landing_page.html')


# Call the Omdb API for movie information
@app.route("/api/search")
def get_titles():
    title = request.args.get("title")
    r = requests.get('http://www.omdbapi.com',
                      params={
                          "apikey": api_key,
                          "s": title,
                          "type": "movie"
                      })
    return r.json()


# Route for reception of cart information
# Storing cart info in session
@app.route("/api/checkout", methods=["POST"])
def get_order():
    data = request.get_json(silent=True) or {}
    cart = data.get("cart", [])
    session["cart"] = cart

    return jsonify({'status': 'ok'})


# Getting cart info from session and returning total
@app.route("/checkout")
def checkout():
    cart = session.get("cart", [])
    total = 0
    number_promo = 0
    keyword = "Back to the Future"
    for item in cart: 
        if keyword in item["title"]:
            total += 15 * item["quantity"]
            number_promo += item["quantity"]
        else: 
            total += 20 * item["quantity"]
    print(number_promo)
    if number_promo == 2:
        total = total - 0.1*30
    elif number_promo > 2:
        total = total - 0.2 * 15 * number_promo
    return render_template('checkout.html', cart = cart, total = total)
