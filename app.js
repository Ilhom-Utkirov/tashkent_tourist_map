const places = [
  {
    name: "Hazrati Imam Complex",
    shortName: "Hazrati Imam",
    category: "Religious and historical",
    time: "1.5–2 h",
    fee: "Grounds usually free; exhibitions may be ticketed",
    why: "A major Islamic ensemble with Barak Khan Madrasah, Tillya Sheikh Mosque and Kaffal Shashi Mausoleum.",
    coords: [41.337381, 69.240517],
    icon: "assets/hazrati-imam.png",
    maps: "https://www.google.com/maps/search/?api=1&query=Hazrati+Imam+Complex+Tashkent"
  },
  {
    name: "Chorsu Bazaar",
    shortName: "Chorsu Bazaar",
    category: "Culture and food",
    time: "1–1.5 h",
    fee: "Free",
    why: "The best introduction to Uzbek everyday life, breads, spices, dried fruit, dairy products and street food.",
    coords: [41.3267, 69.2350],
    icon: "assets/chorsu.png",
    maps: "https://www.google.com/maps/search/?api=1&query=Chorsu+Bazaar+Tashkent"
  },
  {
    name: "Kukeldash Madrasah",
    shortName: "Kukeldash",
    category: "Religious architecture",
    time: "30–45 min",
    fee: "Approx. 20,000–40,000 UZS",
    why: "A 16th-century landmark beside Chorsu and one of the capital's best-known madrasahs.",
    coords: [41.3256, 69.2365],
    icon: "assets/kukeldash.png",
    maps: "https://www.google.com/maps/search/?api=1&query=Kukeldash+Madrasah+Tashkent"
  },
  {
    name: "State Museum of Applied Arts",
    shortName: "Applied Arts",
    category: "Museum and crafts",
    time: "1–1.5 h",
    fee: "Approx. 40,000–60,000 UZS",
    why: "A richly decorated former residence displaying ceramics, woodcarving, embroidery, metalwork and textiles.",
    coords: [41.3063, 69.2564],
    icon: "assets/applied-arts.png",
    maps: "https://www.google.com/maps/search/?api=1&query=State+Museum+of+Applied+Arts+Tashkent"
  }
];

const map = L.map("map", {
  zoomControl: true
}).setView([41.3265, 69.2400], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: "© OpenStreetMap contributors"
}).addTo(map);

const markers = [];
const routeCoords = [];

places.forEach((place, index) => {
  routeCoords.push(place.coords);

  const customIcon = L.divIcon({
    className: "landmark-marker",
    html: `
      <div class="landmark-icon">
        <div class="landmark-badge">${index + 1}</div>
        <img src="${place.icon}" class="landmark-art" alt="${place.name}" />
        <div class="landmark-label">${place.shortName}</div>
      </div>
    `,
    iconSize: [190, 145],
    iconAnchor: [95, 122],
    popupAnchor: [0, -115]
  });

  const marker = L.marker(place.coords, { icon: customIcon }).addTo(map);

  marker.bindPopup(`
    <div class="popup">
      <img src="${place.icon}" alt="${place.name}">
      <div class="popup-title">${index + 1}. ${place.name}</div>
      <div class="popup-text">
        <b>${place.category}</b><br>
        ${place.why}<br><br>
        <b>Visit time:</b> ${place.time}<br>
        <b>Entry fee:</b> ${place.fee}<br><br>
        <a href="${place.maps}" target="_blank">Open in Google Maps</a>
      </div>
    </div>
  `);

  markers.push(marker);
});

L.polyline(routeCoords, {
  color: "#073763",
  weight: 5,
  opacity: 0.85,
  dashArray: "12, 10"
}).addTo(map);

map.fitBounds(routeCoords, { padding: [90, 90] });

const cardsContainer = document.getElementById("cards");

places.forEach((place, index) => {
  const card = document.createElement("div");
  card.className = "place-card";

  card.innerHTML = `
    <img src="${place.icon}" alt="${place.name}">
    <div class="place-content">
      <div class="place-title">
        <span class="place-number">${index + 1}</span>
        ${place.name}
      </div>

      <div class="tag">${place.category}</div>

      <div class="meta">
        <b>Why visit:</b> ${place.why}<br>
        <b>Time:</b> ${place.time}<br>
        <b>Entry:</b> ${place.fee}
      </div>

      <div class="btn-row">
        <a class="btn" href="${place.maps}" target="_blank">Google Maps</a>
        <a class="btn secondary" href="#" onclick="focusPlace(${index}); return false;">View on map</a>
      </div>
    </div>
  `;

  card.addEventListener("click", () => focusPlace(index));
  cardsContainer.appendChild(card);
});

function focusPlace(index) {
  document.querySelectorAll(".place-card").forEach((card, i) => {
    card.classList.toggle("active", i === index);
  });

  map.flyTo(places[index].coords, 16, { duration: 1.1 });

  setTimeout(() => {
    markers[index].openPopup();
  }, 600);
}
