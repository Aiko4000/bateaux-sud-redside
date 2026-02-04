// Données des bateaux
const boats = [
  {
    name: "AVISA",
    type: "Sous-marin",
    image: "assets/avisa.png",
    price: "13 M"
  },
  {
    name: "DINGHY",
    type: "Bateau",
    image: "assets/dinghy.png",
    price: "1M3 / 1M8"
  },
  {
    name: "LONGFIN",
    type: "Bateau",
    image: "assets/longfin.png",
    price: "5M5"
  },
  {
    name: "MARQUIS",
    type: "Bateau",
    image: "assets/marquis.png",
    price: "2M4"
  },
  {
    name: "SEASHARK",
    type: "Jet-ski",
    image: "assets/seashark.png",
    price: "830K"
  }
];

// Quand la page est chargée
window.onload = () => {
  const container = document.getElementById("catalogue");

  if (!container) return;

  boats.forEach(boat => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${boat.image}" alt="${boat.name}">
      <div class="content">
        <h3>${boat.name}</h3>
        <p>${boat.type}</p>
        <strong>Prix : ${boat.price}</strong>
      </div>
    `;

    container.appendChild(card);
  });
};
