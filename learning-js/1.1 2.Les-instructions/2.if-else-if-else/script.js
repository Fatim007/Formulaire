/* 
    1. Parfois, on a besoin d'enchaîner plusieurs conditions afin d'exécuter différentes actions en fonction de différentes conditions;

    On peut donc utiliser les instructions else if(condition){} ou else{}.

    else if(condition){}  est utilisée lorsqu'on a besoin de vérifier une autre condition.

    else{} est utilisé à la fin d'une suite de conditions, lorsqu'on veut exécuter une instruction pour l'ensemble des conditions restantes.
*/

let age = 18;
if(age >= 18) {
    console.log("majeur");
}
else if (age >= 0 && age < 18 ) {
   console.log("mineur");
}

// booleen on utilise moins else if
let isValue = true ;
if(isValue){
    console.log("correcte");
}
else {
    console.log("incorrecte");
}
    

