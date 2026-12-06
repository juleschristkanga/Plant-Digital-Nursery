const boutonDiminuer = document.querySelector("#bouton-diminuer");
const boutonAgrandir = document.querySelector("#bouton-agrandir");

let niveauTaille = 0;
  function AppliquerTaille () {
    document.body.dataset.taille = niveauTaille ;
  }

  boutonAgrandir.addEventListener("click", function () {
      niveauTaille = Math.min(2, niveauTaille + 1);
      AppliquerTaille();
  }); 
boutonDiminuer.addEventListener("click", function () {
    niveauTaille = Math.max(-1, niveauTaille - 1);
      AppliquerTaille();
});
