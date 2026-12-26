// rappel des types de données

let string = "chaine de caractere";
let number = 25;
let boolean = true;
let maVariable; // undefined

// tableaux

let array = ["bordeaux", "toulouse", "nantes"];
// console.log(array[0][3]);

let array2 = ["bordeaux", 24, true, [1, 2], { nom: "denis" }];
// console.log(array2[4].nom);
let objet = {
  pseudo: "denis",
  age: 33,
  technos: ["javascript", "react", "nodeJs"],
  admin: false,
};
//objet.adresse = "22 rue du code";
//console.log(objet);

let data = [
  {
    pseudo: "denis",
    age: 25,
    technos: ["javascript", "react", "nodeJs"],
    admin: false,
  },
  {
    pseudo: "samia",
    age: 24,
    technos: ["CSS", "react", "nodeJs"],
    admin: false,
  },
  {
    pseudo: "nikola",
    age: 42,
    technos: ["php", "react", "nodeJs"],
    admin: true,
  },
];

// console.log(data[2].pseudo[0]);

//--------------------
// structure de controle
// -------------------

if (data[0].age > data[1].age) {
  //console.log(data[0].pseudo + " est plus agé que " + data[1].pseudo);
} else {
  // si faux
}

// While
let w = 0;

while (w < 10) {
  w++;
  //console.log("la valeur de w est de : " + w);
}
// do while

let d = 0;
do {
  d++;
  //console.log(d);
} while (d < 5);

// Les for

for (const user of data) {
  // document.body.innerHTML += `<li> ${user.pseudo} - ${user.age} ans</li>`;
}
// on declare la valeur de i / jusqu'ou on boucle / incrémenter de 1
for (i = 0; i < data.length; i++) {
  // console.log(i);
  // console.log(data[i].technos[0]);
  // document.body.innerHTML += "<h2>" + data[i].pseudo + "</h2>";
}

// switch

document.body.addEventListener("click", (e) => {
  console.log(e.target.id);
  switch (e.target.id) {
    case "javascript":
      document.body.style.background = "yellow";
      break;
    case "php":
      document.body.style.background = "purple";
      break;
    case "python":
      document.body.style.background = "blue";
      break;
    default:
      null;
  }
});
// ---------------------
// Les methodes string
// ---------------------
// une methodes est une fonction

let string2 = "Javascript est un langage orienté objet";

/* console.log(typeof "1"); // = a string
console.log(typeof parseInt("1")); // = number
console.log(eval("1" + 2)); // = 12
console.log(eval(parseInt("1") + 2)); // = 3 */

//console.log(isNaN(string2)); // oui c'est pas un nombre
//console.log(string2.length); // nombre de caractere
//console.log(string2[string2.length - 1]); // entre crochet pour parcourir le tableau

//console.log(string2.indexOf("langage")); // a quel index le mot commence
// retourne -1 s'il ne connais pas

let newString = string2.slice(4, 25);

// console.log(newString); // coupe le nombre de caractere en commence par le debut et avec une , pour un endroit

// console.log(string2.split(" ")); // a chaque fois que tu vois ca tu coupes

// console.log(string2.toLocaleLowerCase()); // tout mettre en minuscule
// console.log(string2.toLocaleUpperCase()); // tout en majuscule

// console.log(string2.replace("Javascript", "PHP")); // remplacer un mot par un autre

// ---------------------
// Les methodes pour les numbers
// ---------------------

let number2 = 42.1234;
let numberString = "42,12 est un chiffre";
// console.log(number2.toFixed(2)); // nombre de chiffre qu'on veut apres la virugle

//console.log(parseInt("43"));
//console.log(parseInt(numberString));
//console.log(parseFloat(numberString));

//console.log(Math.PI);
//console.log(Math.round(4.5)); // arrondir le nombre
//console.log(Math.floor(4.9)); // arrondi en dessous
//console.log(Math.ceil(4.1)); // arrondi au dessus
//console.log(Math.pow(2, 7)); // pour les puissances
//console.log(Math.sqrt(16)); // racine carré
//console.log(Math.random()); // un chiffre aleatoire entre 0 et 1
//console.log(Math.random() * 50); // un chiffre entre 0 et 50
//console.log(Math.floor(Math.random() * 50)); // un chiffre entre 0 et 50 mais sans virgule

// ---------------------
// Les Méthodes Array
// ---------------------

let array3 = ["Javascript", "Php", "Python"];
let array4 = ["Ruby", "Solidity"];

// DEUX METHODES POUR CONCATENEE DES TABLEAUX

// 1 let newArray = array3.concat(array4); // .concat pour concatenée 2 tableaux

// 2 let newArray = [...array3, ...array4];

// Ajouter quelque chose entre les tableaux
//console.log(array3.join(" - "));

// Découpe moi un élément du tableau
//console.log(array3.slice(1));
// Tu me gardes de tel mot a tel mot
//console.log(newArray.slice(2, 5));
//console.log(array3.indexOf("Python"));

// array3.forEach((languages) => console.log(langages));
// console.log(array3.every((languages) => languages === "Php"));

// Enleve le premier element du tableaux
// let shift = array3.shift();
// console.log(shift);

// Enleve le dernier element du tableaux
// console.log(array3.pop());

//const restArray = array3.splice(1, 1, "C++");
//console.log(array3);

// ---------------------
// IMPORTANT
// ---------------------

let arrayNumber = [4, 74, 28, 12, 1];
// Addiction tout le tableaux
// console.log(arrayNumber.reduce((x, y) => x + y));
// Ajoute des éléments au tableaux
// arrayNumber.push("Coucou", 24, true);
// console.log(arrayNumber);

// FILTER, SORT, MAP

// FILTER = filtrer
//console.log(arrayNumber.filter((number) => number > 10));

// SORT = trier, il classe dans l'ordre des nombres par rapport au premier nombre
// trier dans l'odre de grandeur
//console.log(arrayNumber.sort((a, b) => a - b));

// MAP = lister les choses comme un forEach
/* document.body.innerHTML = arrayNumber
  .map((number) => `<li> ${number} </li>`)
  .join(""); */

// ---------------------
// Les méthodes Objects
// ---------------------

/* document.body.innerHTML = data
  .sort((a, b) => b.age - a.age)
  .filter((user) => user.pseudo.includes("a"))
  .map(
    (user) => `
<div class="user-card">
<h2>${user.pseudo}</h2>
<p>Age : ${user.age}</p>
<p>Status : ${user.admin ? "Modérateur" : "Membre"}</p>
</div>
`,
  )
  .join(" "); */

// ---------------------
// les dates
// ---------------------

// Dates classiques

let date = new Date();

// Timestamp nombre de seconde depuis ecoule depuis le 1er janvier 1970
let timeStamp = Date.parse(date);
//console.log(timeStamp);

// IsoString
let iso = date.toISOString();
//console.log(date.toISOString());

function dateParser(chaine) {
  let newDate = new Date(chaine).toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
  });
  return newDate;
}
//console.log(dateParser(date));
//console.log(dateParser(timeStamp));
//console.log(dateParser(iso));

// ---------------------
// Le descructuring
// ---------------------

let moreData = {
  destVar: ["Element 1", "Element 2"],
};
const { destVar } = moreData; // const destVar = moreData.destVar
//console.log(moreData.destVar);
//console.log(destVar);

let array5 = [70, 80, 90];
let [x, y, z] = array5;

//console.log(x);
//console.log(y);
//console.log(z);
console.log(iso);
const dateDestructuring = (chaine) => {
  let newDate = chaine.split("T")[0];
  let [y, m, d] = newDate.split("-");
  return [d, m, y].join("/");
};
console.log(dateDestructuring(iso));

// ---------------------
// Les datasets
// ---------------------
