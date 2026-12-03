// ===== 11 LD: KONTAKTŲ FORMA =====

const forma = document.querySelector("#kontaktuForma");

if (forma) {

  const mygtukas = forma.querySelector('button[type="submit"]');
  const rezultatas = document.querySelector("#formosRezultatas");
  const telefonas = document.querySelector("#telefonas");

  // ----- 2. TELEFONO NUMERIO FORMATAVIMAS -----
  telefonas.addEventListener("input", function () {
    let tekstas = telefonas.value;
    let skaitmenys;

    if (tekstas.startsWith("+370")) {
      // „+370“ jau yra – imami tik po jo einantys skaitmenys
      skaitmenys = tekstas.slice(4).replace(/\D/g, "");
    } else {
      // a. Paliekami tik skaitmenys
      skaitmenys = tekstas.replace(/\D/g, "");

      // Jei vartotojas pats rašo 3, 37, 370 – leidžiama užbaigti „+370“
      if (skaitmenys !== "" && "370".startsWith(skaitmenys)) {
        telefonas.value = "+" + skaitmenys;
        return;
      }
      // Jei numeris įvestas su 370 arba 8 pradžioje – jie pašalinami
      if (skaitmenys.startsWith("370")) {
        skaitmenys = skaitmenys.slice(3);
      } else if (skaitmenys.startsWith("8")) {
        skaitmenys = skaitmenys.slice(1);
      }
    }

    // b. Ilgis ribojamas iki 8 skaitmenų (6xx xxxxx)
    skaitmenys = skaitmenys.slice(0, 8);

    // c. Automatiškai pridedama „+370“ ir tarpai
    if (skaitmenys === "") {
      telefonas.value = tekstas.startsWith("+370") ? "+370" : "";
    } else if (skaitmenys.length <= 3) {
      telefonas.value = "+370 " + skaitmenys;
    } else {
      telefonas.value = "+370 " + skaitmenys.slice(0, 3) + " " + skaitmenys.slice(3);
    }
  });

  // 1 validacija 

  // Patikrina vieną lauką ir grąžina klaidos tekstą (arba "", jei klaidos nėra)
  function klaidosTekstas(laukas) {
    const reiksme = laukas.value.trim();

    // a. Privalomas laukas negali būti tuščias
    if (reiksme === "") {
      return "Šis laukas privalomas.";
    }
    // c. Vardą ir pavardę gali sudaryti tik raidės
    if ((laukas.id === "vardas" || laukas.id === "pavarde") && !/^\p{L}+$/u.test(reiksme)) {
      return "Galima įvesti tik raides.";
    }
    // b. El. pašto formatas
    if (laukas.id === "elPastas" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(reiksme)) {
      return "Neteisingas el. pašto formatas (pvz., vardenis@mail.lt).";
    }
    // 2 užduotis: telefono numeris turi būti +370 6xx xxxxx
    if (laukas.id === "telefonas" && !/^\+370 6\d{2} \d{5}$/.test(reiksme)) {
      return "Įveskite numerį formatu +370 6xx xxxxx.";
    }
    return "";
  }

  // f. Parodo arba paslepia klaidą po lauku
  function rodytiKlaida(laukas) {
    const tekstas = klaidosTekstas(laukas);
    document.querySelector("#" + laukas.id + "Klaida").textContent = tekstas;
    laukas.classList.toggle("is-invalid", tekstas !== "");
  }

  // d. Vertinimo klausimų reikšmės turi būti nuo 1 iki 10
  function vertinimaiTeisingi() {
    for (let i = 1; i <= 3; i++) {
      const reiksme = Number(document.querySelector("#klausimas" + i).value);
      if (reiksme < 1 || reiksme > 10) {
        return false;
      }
    }
    return true;
  }

  // e. Mygtukas „Siųsti“ aktyvus tik tada, kai klaidų nėra
  const tekstoLaukai = forma.querySelectorAll(".form-control");

  function atnaujintiMygtuka() {
    let viskasGerai = vertinimaiTeisingi();
    tekstoLaukai.forEach(function (laukas) {
      if (klaidosTekstas(laukas) !== "") {
        viskasGerai = false;
      }
    });
    mygtukas.disabled = !viskasGerai;
  }

  // Tikrinama realiu laiku – kiekvieną kartą, kai kas nors įvedama
  tekstoLaukai.forEach(function (laukas) {
    laukas.addEventListener("input", function () {
      rodytiKlaida(laukas);
      atnaujintiMygtuka();
    });
  });

  // Slankiklio skaičius rodomas šalia klausimo
  for (let i = 1; i <= 3; i++) {
    document.querySelector("#klausimas" + i).addEventListener("input", function () {
      document.querySelector("#klausimas" + i + "Reiksme").textContent = this.value;
      atnaujintiMygtuka();
    });
  }

  atnaujintiMygtuka();

  // ----- FORMOS PATEIKIMAS -----
  forma.addEventListener("submit", function (event) {
    event.preventDefault();

    const duomenys = {
      vardas: document.querySelector("#vardas").value.trim(),
      pavarde: document.querySelector("#pavarde").value.trim(),
      elPastas: document.querySelector("#elPastas").value.trim(),
      telefonas: telefonas.value,
      adresas: document.querySelector("#adresas").value.trim(),
      dizainas: document.querySelector("#klausimas1").value,
      turinys: document.querySelector("#klausimas2").value,
      rekomendacija: document.querySelector("#klausimas3").value
    };

    console.log(duomenys);

    const vidurkis = (Number(duomenys.dizainas) + Number(duomenys.turinys) + Number(duomenys.rekomendacija)) / 3;

    rezultatas.innerHTML =
      "<h4>Pateikti duomenys</h4>" +
      "<p>Vardas: " + duomenys.vardas + "</p>" +
      "<p>Pavardė: " + duomenys.pavarde + "</p>" +
      "<p>El. paštas: <a href='mailto:" + duomenys.elPastas + "'>" + duomenys.elPastas + "</a></p>" +
      "<p>Tel. numeris: " + duomenys.telefonas + "</p>" +
      "<p>Adresas: " + duomenys.adresas + "</p>" +
      "<p>Dizaino vertinimas: " + duomenys.dizainas + "/10</p>" +
      "<p>Turinio vertinimas: " + duomenys.turinys + "/10</p>" +
      "<p>Rekomendacija: " + duomenys.rekomendacija + "/10</p>" +
      "<p><strong>" + duomenys.vardas + " " + duomenys.pavarde + ": " + vidurkis.toFixed(1) + "</strong></p>";
  });

  // 3 mygtukas
  document.querySelector("#isvalyti").addEventListener("click", function () {
    // b. Išvalomi visi laukai (slankikliai grįžta į 5)
    forma.reset();

    for (let i = 1; i <= 3; i++) {
      document.querySelector("#klausimas" + i + "Reiksme").textContent = "5";
    }

    // b. Pašalinami klaidų pranešimai
    tekstoLaukai.forEach(function (laukas) {
      laukas.classList.remove("is-invalid");
      document.querySelector("#" + laukas.id + "Klaida").textContent = "";
    });

    // b. Pašalinami parodyti duomenys ir vidurkis
    rezultatas.innerHTML = "";

    // c. Forma grąžinama į pradinę būseną (mygtukas vėl neaktyvus)
    atnaujintiMygtuka();
  });
}

// 12 ld
// Įgūdžių progreso lenta (Skill Kanban)
const igudziai = [
  { pavadinimas: "Python", busena: "Atlikta", xp: 80 },
  { pavadinimas: "HTML", busena: "Atlikta", xp: 60 },
  { pavadinimas: "CSS", busena: "Atlikta", xp: 50 },
  { pavadinimas: "MATLAB", busena: "Mokomasi", xp: 55 },
  { pavadinimas: "JavaScript", busena: "Mokomasi", xp: 45 },
  { pavadinimas: "Git ir GitHub", busena: "Mokomasi", xp: 40 },
  { pavadinimas: "Mašininis mokymasis", busena: "Planuojama", xp: 30 },
  { pavadinimas: "Neuroniniai tinklai", busena: "Planuojama", xp: 20 }
];

const busenos = ["Planuojama", "Mokomasi", "Atlikta"];
const kanbanas = document.querySelector("#kanbanas");

// Lygis ir rangas pagal XP
function gautiLygi(xp) {
  if (xp >= 300) return { lygis: 4, rangas: "Profesionalas" };
  if (xp >= 150) return { lygis: 3, rangas: "Specialistas" };
  if (xp >= 50) return { lygis: 2, rangas: "Praktikantas" };
  return { lygis: 1, rangas: "Pradedantysis" };
}

function piestiLenta() {
  kanbanas.innerHTML = "";

  // Kiekvienai būsenai – stulpelis
  busenos.forEach(function (busena) {
    const stulpelis = document.createElement("div");
    stulpelis.className = "kanban-stulpelis";

    const antraste = document.createElement("h3");
    antraste.textContent = busena;
    stulpelis.appendChild(antraste);

    // Įgūdžių kortelės
    igudziai.forEach(function (igudis) {
      if (igudis.busena === busena) {
        const kortele = document.createElement("div");
        kortele.className = "kanban-kortele";

        const pavadinimas = document.createElement("h4");
        pavadinimas.textContent = igudis.pavadinimas;

        const xp = document.createElement("span");
        xp.textContent = igudis.xp + " XP";

        // Būsenos keitimas
        const pasirinkimas = document.createElement("select");
        busenos.forEach(function (b) {
          const variantas = document.createElement("option");
          variantas.value = b;
          variantas.textContent = b;
          if (b === igudis.busena) variantas.selected = true;
          pasirinkimas.appendChild(variantas);
        });

        pasirinkimas.addEventListener("change", function () {
          igudis.busena = pasirinkimas.value;
          piestiLenta();
        });

        kortele.appendChild(pavadinimas);
        kortele.appendChild(xp);
        kortele.appendChild(pasirinkimas);
        stulpelis.appendChild(kortele);
      }
    });

    kanbanas.appendChild(stulpelis);
  });

  // XP skaičiuojami tik „Atlikta“ įgūdžiams
  let bendrasXp = 0;
  igudziai.forEach(function (igudis) {
    if (igudis.busena === "Atlikta") bendrasXp += igudis.xp;
  });

  const lygis = gautiLygi(bendrasXp);
  document.querySelector("#xpInfo").innerHTML =
    "Bendras XP: <strong>" + bendrasXp + "</strong> | " +
    "Lygis: <strong>" + lygis.lygis + "</strong> | " +
    "Rangas: <strong>" + lygis.rangas + "</strong>";
}

if (kanbanas) {
  const info = document.createElement("div");
  info.id = "xpInfo";
  kanbanas.before(info);
  piestiLenta();
}