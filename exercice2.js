let valeurs=[0, 1, "", "0", null, undefined, NaN, false, [], {}];

let i;
let affichage;
let res;
for(i=0;i<valeurs.length; i++){

  affichage =String(valeurs[i]);

  if (valeurs[i] === "") {
    affichage = "(chaine vide)";
  }

  if (valeurs[i]) {
         res = "truthy";
  }else {

         res= "falsy";
  }
    console.log(affichage + " -> " + res);



}

