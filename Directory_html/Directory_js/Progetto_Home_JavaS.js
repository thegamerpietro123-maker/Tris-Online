const btnCpu = document.getElementById("btn-cpu"); //bottone cpu
const btnPlayer = document.getElementById("btn-player"); //bottone player

btnCpu.addEventListener("click", function () {
  //funzione quando schiaccia bottone cpu
  localStorage.setItem("modalita_Gioco", "cpu"); //creo un casonnetto con dentro cpu, si ricorda di cpu anche quando cambio pagina
  window.location.href = "../Directory_html/Progetto.html"; //vado in progetto html
});

btnPlayer.addEventListener("click", function () {
  //funzione quando schiaccia bottone player
  localStorage.setItem("modalita_Gioco", "player"); //creo un casonnetto con dentro player, si ricorda di player anche quando cambio pagina
  window.location.href = "../Directory_html/Progetto.html"; //vado in progetto html
});
