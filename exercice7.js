let nomProduit = "Clavier mécanique";
let prix = 89.99;
let quantite = 3;
let codePromo = null;
let reductionPourcentage = 10;
let estMembre = true;
let soldeCompte = 250;

 let sousTotal = prix * quantite;
 console.log("Sous-total :", sousTotal);

let reduction = (codePromo ?? null) && estMembre ? sousTotal * (reductionPourcentage / 100) : 0;
 console.log("réduction :", reduction);

let totalFinal = sousTotal - reduction;
console.log("total final :", totalFinal);

let paiementAccepte = soldeCompte >= totalFinal;
console.log(paiementAccepte ? "Paiement  accepté" : "solde insuffisant");

if (paiementAccepte) {
    soldeCompte -= totalFinal;
    console.log("nouveau solde :", soldeCompte);
}

console.log("===== RÉCAPITULATIF =====");
console.log("produit   :", nomProduit);
console.log("quantité  :", quantite);
console.log("Prix unit.:", prix, "MAD");
console.log("sous-total:", sousTotal, "MAD");
console.log("réduction :", reduction, "MAD");
console.log("total     :", totalFinal, "MAD");
console.log("Statut    :", paiementAccepte ? "Paiement accepté" : "Solde insuffisant");
console.log("Solde     :", soldeCompte, "MAD");
console.log("=========================");