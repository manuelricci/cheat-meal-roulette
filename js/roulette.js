// Ogni posto ha: Name, Url, Cuisine (etichetta mostrata) e Img (categoria foto).
const cheat_meals = [
  { Name: "Toyama", Url: "http://www.ristorantetoyama.it/", Cuisine: "Giapponese", Img: "sushi" },
  { Name: "Wakaba", Url: "https://wakabamilano.blogspot.com/?m=1", Cuisine: "Giapponese", Img: "sushi" },
  { Name: "El Chorillano", Url: "https://zero.eu/it/luoghi/166746-el-chorillano,milano/", Cuisine: "Sudamericano", Img: "latin" },
  { Name: "Nima", Url: "http://nimasushi.it/ristorante/milano/#menu-toggle", Cuisine: "Sushi", Img: "sushi" },
  { Name: "Bomaki", Url: "https://www.bomaki.it/", Cuisine: "Sushi & Poke", Img: "poke" },
  { Name: "La Perla D'Oro", Url: "https://www.laperladoro.it/i-ristoranti/", Cuisine: "Pesce", Img: "seafood" },
  { Name: "Tenoha", Url: "https://www.tenoha.it/", Cuisine: "Giapponese", Img: "sushi" },
  { Name: "Zàzà Ramen", Url: "https://www.zazaramen.it/", Cuisine: "Ramen", Img: "ramen" },
  { Name: "Bhangrabar", Url: "http://bhangrabar.it/", Cuisine: "Indiano", Img: "indian" },
  { Name: "Plato Chic Superfood", Url: "https://platomilano.com/", Cuisine: "Healthy", Img: "healthy" },
  { Name: "Karbon y Limon", Url: "http://www.dkarbonylimon.com/", Cuisine: "Grigliata", Img: "grill" },
  { Name: "Beirut", Url: "http://www.ristorantebeirut.it/", Cuisine: "Libanese", Img: "mezze" },
  { Name: "California Bakery", Url: "http://www.californiabakery.it/", Cuisine: "Bakery", Img: "bakery" },
  { Name: "Acai Sister", Url: "https://www.acaisisters.com/", Cuisine: "Açaí bowl", Img: "healthy" },
  { Name: "Hygge", Url: "http://www.hyggecorner.com/", Cuisine: "Brunch", Img: "bakery" },
  { Name: "Le Biciclette", Url: "http://www.lebiciclette.com/", Cuisine: "Bistrot", Img: "tapas" },
  { Name: "Fuorimano", Url: "http://fuorima.no/otbp.html", Cuisine: "Cocktail bar", Img: "tapas" },
  { Name: "Golfo di Mondello", Url: "https://m.facebook.com/GolfoDiMondelloMilano", Cuisine: "Siciliano", Img: "seafood" },
  { Name: "Flower Burger", Url: "https://www.flowerburger.it/", Cuisine: "Burger veg", Img: "burger" },
  { Name: "Hamerica's", Url: "https://www.hamericas.com/", Cuisine: "Burger", Img: "burger" },
  { Name: "100 Montaditos", Url: "https://italy.100montaditos.com/it/menu/", Cuisine: "Spagnolo", Img: "tapas" },
  { Name: "Macha Cafe", Url: "https://www.machacafe.it/", Cuisine: "Matcha", Img: "matcha" },
  { Name: "Avobrothers", Url: "https://www.avobrothers.com/food", Cuisine: "Healthy", Img: "healthy" },
  { Name: "Grezzo", Url: "https://grezzorawchocolate.com/", Cuisine: "Dolci raw", Img: "gelato" },
  { Name: "La Romana", Url: "https://www.gelateriaromana.com/53-gelateria-milano.php", Cuisine: "Gelato", Img: "gelato" },
  { Name: "Kanji", Url: "http://www.kanjimilano.com/", Cuisine: "Sushi", Img: "sushi" },
];

// Foto Unsplash selezionate per categoria di cucina (ID stabili, verificati).
const FOOD_PHOTOS = {
  sushi: "photo-1579871494447-9811cf80d66c",
  ramen: "photo-1569718212165-3a8278d5f624",
  burger: "photo-1568901346375-23c9450c58cd",
  poke: "photo-1546069901-ba9599a7e63c",
  healthy: "photo-1512621776951-a57141f2eefd",
  bakery: "photo-1509440159596-0249088772ff",
  indian: "photo-1585937421612-70a008356fbe",
  mezze: "photo-1542528180-1c2803fa048c",
  tapas: "photo-1515443961218-a51367888e4b",
  gelato: "photo-1567206563064-6f60f40a2b57",
  matcha: "photo-1515823662972-da6a2e4d3002",
  seafood: "photo-1559737558-2f5a35f4523b",
  grill: "photo-1529692236671-f1f6cf9683ba",
  latin: "photo-1551504734-5ee1c4a1479b",
};

function photoUrl(meal) {
  const id = FOOD_PHOTOS[meal.Img] || FOOD_PHOTOS.healthy;
  return `https://images.unsplash.com/${id}?w=720&q=70&auto=format&fit=crop`;
}

const card = document.querySelector("[data-card]");
const img = document.querySelector("[data-img]");
const nameEl = document.querySelector("[data-name]");
const metaEl = document.querySelector("[data-meta]");
const spin = document.querySelector("[data-spin]");
const spinLabel = document.querySelector("[data-spin-label]");

const TOTAL = cheat_meals.length;
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

// Carica l'immagine e risolve quando è pronta (così la card non "lampeggia").
function loadImage(url) {
  return new Promise((resolve) => {
    const probe = new Image();
    probe.onload = probe.onerror = () => resolve();
    probe.src = url;
  });
}

function setImage(meal) {
  return loadImage(photoUrl(meal)).then(() => {
    img.src = photoUrl(meal);
    img.alt = `${meal.Name}, cucina ${meal.Cuisine}`;
    img.classList.add("is-loaded");
  });
}

function reveal(meal) {
  nameEl.textContent = meal.Name;
  metaEl.innerHTML = `<span class="chip"></span> Milano`;
  metaEl.querySelector(".chip").textContent = meal.Cuisine;
  card.href = meal.Url;
  card.target = "_blank";
  card.rel = "noopener noreferrer";
  card.classList.remove("is-spinning");
  card.classList.add("is-revealed");
  spinLabel.textContent = "Gira di nuovo";
  spin.disabled = false;
}

// Mescola velocemente i nomi (effetto roulette) e poi atterra sul risultato.
function shuffleNames(selected) {
  const cycles = 26;
  let elapsed = 0;
  for (let i = 0; i <= cycles; i++) {
    const progress = i / cycles;
    elapsed += 35 + 240 * progress * progress; // ease-out: rallenta verso la fine
    setTimeout(() => {
      if (i === cycles) {
        setImage(cheat_meals[selected]).then(() => reveal(cheat_meals[selected]));
      } else {
        nameEl.textContent =
          cheat_meals[Math.floor(Math.random() * TOTAL)].Name;
      }
    }, elapsed);
  }
}

spin.addEventListener("click", () => {
  spin.disabled = true;
  card.classList.remove("is-revealed");
  card.removeAttribute("href");
  img.classList.remove("is-loaded");
  metaEl.textContent = "";

  const selected = Math.floor(Math.random() * TOTAL);

  if (prefersReducedMotion) {
    nameEl.textContent = "…";
    setImage(cheat_meals[selected]).then(() => reveal(cheat_meals[selected]));
    return;
  }

  card.classList.add("is-spinning");
  shuffleNames(selected);
});
