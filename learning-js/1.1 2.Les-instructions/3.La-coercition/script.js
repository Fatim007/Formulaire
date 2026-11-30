/* 
    1. En JavaScript, certaines valeurs vont être converties en valeurs d'un autre type lorsqu'on les utilise dans des opérations ou des conditions, c'est la coercition de type. (type coercion).
*/

const nb1 = 150;
const nb2 = "150";
// coercition de type conversion d'un type à un autre
if(nb1 == nb2){
    console.log("instruction excécuté");
}

if(nb1 === nb2){
    console.log("instruction excuté")
}
// on voit bien que avec l'égalité stricte l'instruvtion ne sera pas excécuté 
