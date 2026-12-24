// Créer un événement au scroll

// Réduire la navbar quand on descend vers le vite, la remettre à sa taille initiale si on remonte tout en haut

// Faire apparaitre l'image de la partie improvise

// Faire apparaitre la popup quand on est en bas du site

// Bonus : quand on clicke sur la popup elle disparait pour toujours

let playOne = true;

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.height = "45px";
  } else {
    navbar.style.height = "90px";
  }

  // formule pour avoir la taille de la page et la mettre en pourcentage
  // window.scrollY = c'est la valeur avec le haut de la barre de scroll sur le site
  // window.innerHeight = avec ca on a bien 100% quand on descend tout en bas de la page
  // document.body.offsetHeight = valeur global du body mais si on bouge l'ecran l'ecriture prend plus de place et ca change la taille de base
  let scrollValue =
    (window.scrollY + window.innerHeight) / document.body.offsetHeight;

  if (scrollValue > 0.45) {
    imgImprovise.style.opacity = "1";
    imgImprovise.style.transform = "none";
  }
  if (scrollValue > 0.85 && playOne) {
    popup.style.opacity = "1";
    popup.style.transform = "none";
    playOne = false;
  }
});

closeBtn.addEventListener("click", () => {
  popup.style.opacity = "0";
  popup.style.transform = "translateX(500px)";
});
