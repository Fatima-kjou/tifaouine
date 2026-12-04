# Algorithme - Coopérative Tifaouine

## Variables
- nombre = 0
- prixActuel = 120
- total = 0

## Algorithme du changement de prix
1. DEBUT
2. L'utilisateur choisit un format
3. prixActuel = valeur du format choisi
4. Afficher prixActuel + taille
5. SI nombre > 0 ALORS
   total = nombre * prixActuel
   Afficher "Total : total DH"
6. FIN

## Algorithme du panier + Calcul du total
1. DEBUT
2. nombre = 0, prixActuel = 120, total = 0
3. SI clic sur "Ajouter au panier" ALORS
   - nombre = nombre + 1
   - Afficher nombre dans le compteur
   - Calculer le total :
     total = nombre * prixActuel
   - Afficher "Produit ajouté ! Total : total DH"
   - Changer bouton en "Ajouté !" pendant 1.5s
4. FIN

## Exemple de calcul
- Format : 500 ml -> prixActuel = 220
- Clics : 2 -> nombre = 2
- Total = 2 * 220 = 440 DH