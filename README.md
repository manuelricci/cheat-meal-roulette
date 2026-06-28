# Cheat Meal Roulette

Questo semplice script permette di scegliere in maniera casuale il prossimo posto dove consumare il pasto sgarro.

## Come aggiungere un nuovo posto

Per aggiungere un nuovo posto nella roulette bisogna aggiornare la variabile `cheat_meals` in `js/roulette.js`. Ogni voce è un oggetto con:

- `Name`: nome mostrato
- `Url`: link aperto al click sulla card del risultato
- `Cuisine`: etichetta della cucina mostrata sotto il nome (es. `Ramen`, `Burger`)
- `Img`: categoria della foto, fra le chiavi di `FOOD_PHOTOS` (`sushi`, `ramen`, `burger`, `poke`, `healthy`, `bakery`, `indian`, `mezze`, `tapas`, `gelato`, `matcha`, `seafood`, `grill`, `latin`)

Esempio:

```javascript
const cheat_meals = [
	{ Name: "Flower Burger", Url: "https://www.flowerburger.it/", Cuisine: "Burger veg", Img: "burger" },
	{ Name: "Bomaki", Url: "https://www.bomaki.it/", Cuisine: "Sushi & Poke", Img: "poke" },
	{ Name: "Nome a piacere", Url: "https://esempio.it/", Cuisine: "Cucina", Img: "healthy" } // Nuovo posto
];
```

## Crediti

- Manuel Ricci - [Web Specialist](https://manuelricci.com)
