//11 ld

const forma = document.querySelector("#kontaktuForma");

if (forma) {

  // Slankiklio skaičius rodomas šalia klausimo
  document.querySelector("#klausimas1").addEventListener("input", function () {
    document.querySelector("#klausimas1Reiksme").textContent = this.value;
  });
  document.querySelector("#klausimas2").addEventListener("input", function () {
    document.querySelector("#klausimas2Reiksme").textContent = this.value;
  });
  document.querySelector("#klausimas3").addEventListener("input", function () {
    document.querySelector("#klausimas3Reiksme").textContent = this.value;
  });

  forma.addEventListener("submit", function (event) {

    // a puslapis 
    event.preventDefault();

    // b duomenys išsaugomi 
    const duomenys = {
      vardas: document.querySelector("#vardas").value,
      pavarde: document.querySelector("#pavarde").value,
      elPastas: document.querySelector("#elPastas").value,
      telefonas: document.querySelector("#telefonas").value,
      adresas: document.querySelector("#adresas").value,
      dizainas: document.querySelector("#klausimas1").value,
      turinys: document.querySelector("#klausimas2").value,
      rekomendacija: document.querySelector("#klausimas3").value
    };

    // c objektas konsolėje
    console.log(duomenys);

    // d duomenys parodomi po forma
    document.querySelector("#formosRezultatas").innerHTML =
      "<h4>Pateikti duomenys</h4>" +
      "<p>Vardas: " + duomenys.vardas + "</p>" +
      "<p>Pavardė: " + duomenys.pavarde + "</p>" +
      "<p>El. paštas: <a href='mailto:" + duomenys.elPastas + "'>" + duomenys.elPastas + "</a></p>" +
      "<p>Tel. numeris: " + duomenys.telefonas + "</p>" +
      "<p>Adresas: " + duomenys.adresas + "</p>" +
      "<p>Dizaino vertinimas: " + duomenys.dizainas + "/10</p>" +
      "<p>Turinio vertinimas: " + duomenys.turinys + "/10</p>" +
      "<p>Rekomendacija: " + duomenys.rekomendacija + "/10</p>";
  });
}