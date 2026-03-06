let nom = "   Fatima   ";
let age = "23";
let email = "fatima@example";
let scoreJeu = "150pts";
let estAdmin = "false";
let derniereConnexion = null;
let nombreConnexions = "0";

 let nomCorrige  = nom.trim();
if (nomCorrige === "") nomCorrige = "Inconnu";

let ageNum = Number(age);
let ageValide = (!Number.isNaN(ageNum) && ageNum > 0) ? ageNum : "valeur invalide";

let emailValide   = (email.indexOf("@") !== -1 && email.indexOf(".", email.indexOf("@")) !== -1) ? "valide" : "invalide";

let scoreNum =   parseInt(scoreJeu);
 if (Number.isNaN(scoreNum)) scoreNum =  0;

let estAdminBool = (estAdmin === "true") ? true : false;

let derniereConnexionVal = derniereConnexion ?? "Jamais connecté";

   let nbConn = Number(nombreConnexions);
let nbConnStr = (nbConn === 0) ? "Aucune connexion" : nbConn;

console.log("===== RAPPORT UTILISATEUR =====");
 console.log('nom              :', `"${nomCorrige}" (corrigé : espaces supprimés)`);
console.log('age              :', ageValide, (ageValide === "valeur invalide" ? "" : "(valide)"));
console.log('email            :', `"${email}" (${emailValide})`);
console.log('scoreJeu         :', scoreNum, `(extrait depuis "${scoreJeu}")`);
console.log('estAdmin         :', estAdminBool, `(attention : Boolean("false") = true, conversion manuelle requise)`);
console.log('derniereConnexion:', `"${derniereConnexionVal}" (valeur par défaut via ??)`);
console.log('nombreConnexions :', `"${nbConnStr}" (${nbConn === 0 ? "0 après conversion" : nbConn})`);
console.log("================================");