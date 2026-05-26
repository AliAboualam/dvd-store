## USER GUIDE

Ceci est une application pour l'estimation de prix de vente de DVDs en promotion
il est nécessaire de créer un fichier api_key.txt et de le remplir avec la clé disponible sur
https://www.omdbapi.com/apikey.aspx
Etapes à suivre:

1- Installer Python Version 3.14.0 et pip
2- Créer un environnement virtuel: 
dans le terminal:

création: 

python -m venv nom_du_venv

activation: 

powershell:  

nom_du_venv/Scripts/Activate.ps1
mac & linux: 

source nom_du_venv/bin/activate

désactiver: 

deactivate

sur linux l'installation de venv peut-être nécessaire: 

sudo apt update

sudo apt install python3-venv

3- installer les requirements: 

pip install -r requirements.txt

4- dans le terminal, entrer: 

flask run

5- dans le navigateur, aller à localhost:5000

6- entrer minimum 5 charactères dans la barre de recherche ou appuyer sur entrer

7- Sous les poster des films, ajouter le nombre de copies et cliquer sur Add to cart

8- Cliquer sur l'icône panier en haut à gauche

9- Calcul afficher, appuyer sur clear pour vider le panier et revenir à la page d'accueil.
