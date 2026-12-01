
const btnCriar = document.getElementById("btnCriar");
const btnNebula = document.getElementById("btnNebula");

const areaCriar = document.getElementById("areaCriar");
const areaNebula = document.getElementById("areaNebula");

const btnEnviar = document.getElementById("btnEnviar");
const ideia = document.getElementById("ideia");
const respostaNebula = document.getElementById("respostaNebula");

btnCriar.addEventListener("click", function () {
  areaCriar.hidden = false;
  areaNebula.hidden = true;
});

btnNebula.addEventListener("click", function () {
  areaNebula.hidden = false;
  areaCriar.hidden = true;
});

btnEnviar.addEventListener("click", function () {
  const texto = ideia.value.trim();

  if (texto === "") {
    respostaNebula.textContent = "Conte sua ideia primeiro!";
    return;
  }

  respostaNebula.textContent =
    "Sua ideia: " + texto +
    "\n\nA Nebula ainda precisa ser conectada à inteligência artificial para conversar com você.";
});
