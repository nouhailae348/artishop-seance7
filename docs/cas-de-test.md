
# Cas de test · Panier ArtiShop

Règles de Nadia (PO) :
- Quantité de 1 au stock disponible.
- Tajine de Safi : 250 MAD, stock 12.
- Livraison à Rabat : 35 MAD.
- Livraison offerte dès 1 000 MAD après remise.
- RAMADAN20 retire 20 % et ne doit être appliqué qu'une seule fois.

| ID | Objectif / Description | Données | Résultat attendu |
| --- | --- | --- | --- |
| TC01 | Quantité : limite basse invalide | Quantité = 0, stock = 12 | Erreur : quantité invalide |
| TC02 | Quantité : limite basse valide | Quantité = 1, stock = 12 | Acceptée |
| TC03 | Quantité : limite haute valide | Quantité = 12, stock = 12 | Acceptée |
| TC04 | Quantité : limite haute invalide | Quantité = 13, stock = 12 | Stock insuffisant |
| TC05 | Livraison payante sous 1 000 MAD | 2 tajines à 250 MAD, Rabat | 535 MAD |
| TC06 | Livraison offerte dès 1 000 MAD | 4 tajines à 250 MAD, Rabat | 1 000 MAD |
| TC07 | RAMADAN20 appliqué une seule fois | 2 tajines, Rabat, RAMADAN20 deux fois | 435 MAD |