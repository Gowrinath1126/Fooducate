// Andhra Pradesh food data with YouTube recipe links (30+ items)
const foodItems = [
  {
    name: "Gongura Mutton",
    description: "Spicy mutton curry cooked with tangy gongura leaves.",
    img: "images/gongura_mutton.jpg",
    youtube: "https://www.youtube.com/embed/ff_QSsWmYjs?si=ej4SMrZrD-kQWFz5"
  },
  {
    name: "Pulihora (Tamarind Rice)",
    description: "Tangy rice made with tamarind, green chilies, and curry leaves.",
    img: "images/pulihora.jpg",
    youtube: "https://www.youtube.com/embed/H0J9XiqrWb4?si=Yd2b38yTGTo9UYgP"
  },
  {
    name: "Pesarattu",
    description: "Green gram dosa served with ginger chutney.",
    img: "images/pesarattu.jpg",
    youtube: "https://www.youtube.com/embed/7EHalYIyslU?si=c7bCSOjjtCmKVGdo"
  },
  {
    name: "Andhra Chicken Curry",
    description: "Fiery hot chicken curry with Andhra spices.",
    img: "images/andhra_chicken.jpg",
    youtube: "https://www.youtube.com/embed/AkbTqSfr6-g?si=nX0SrsHyjuEX_HJB"
  },
  {
    name: "Royyala Iguru (Prawn Curry)",
    description: "Traditional Andhra-style spicy prawn curry.",
    img: "images/royyala_iguru.jpg",
    youtube: "https://www.youtube.com/embed/2hteFzLuR20?si=0t1Q82emYBKrZxs3"
  },
  {
    name: "Andhra Kodi Vepudu",
    description: "Andhra-style spicy chicken fry with curry leaves.",
    img: "images/kodi_vepudu.jpg",
    youtube: "https://www.youtube.com/embed/CMDuPwMNj90?si=Iou85O_tJU3aVTjz"
  },
  {
    name: "Gutti Vankaya Curry",
    description: "Stuffed brinjal curry with rich peanut and sesame paste.",
    img: "images/gutti_vankaya.jpg",
    youtube: "https://www.youtube.com/embed/QuuH1CBQqKU?si=DybtGQqTTPJT3iPw"
  },
  {
    name: "Natu Kodi Pulusu",
    description: "Country chicken curry cooked with tamarind and spices.",
    img: "images/natu_kodi_pulusu.jpg",
    youtube: "https://www.youtube.com/embed/qdM1oJhaMU0?si=xVE3u33h1pf2m3dS"
  },
  {
    name: "Chepala Pulusu (Fish Curry)",
    description: "Tangy fish curry simmered in tamarind gravy.",
    img: "images/chepala_pulusu.jpg",
    youtube: "https://www.youtube.com/embed/dm0hvisCRJc?si=raXcNGSiiIwAwWWG"
  },
  {
    name: "Avakaya Pickle",
    description: "Iconic Andhra raw mango pickle made with mustard and chili.",
    img: "images/avakaya.jpg",
    youtube: "https://www.youtube.com/embed/WddhP0uHizM?si=j1ruIMRXWBVdYvGy"
  },
  {
    name: "Gongura Pachadi",
    description: "Tangy and spicy chutney made with sorrel leaves.",
    img: "images/gongura_pachadi.jpg",
    youtube: "https://www.youtube.com/embed/33d7_WDVIsE?si=9-lV4-x_lmz1wdUg"
  },
  {
    name: "Ulavacharu (Horse Gram Rasam)",
    description: "Rich and tangy horse gram soup served with rice.",
    img: "images/ulavacharu.jpg",
    youtube: "https://www.youtube.com/embed/qK3YmsCGQ7A?si=UTWE48RyyW0xLobW"
  },
  {
    name: "Andhra Meals",
    description: "Full traditional thali with rice, curry, dal, pickle, and chutney.",
    img: "images/andhra_meals.jpg",
    youtube: "https://www.youtube.com/embed/U-e0WgjkXpE?si=JCqBhgPU-TKSzc2D"
  },
  {
    name: "Ragi Sangati",
    description: "Nutritious ragi balls usually served with chicken curry.",
    img: "images/ragi_sangati.jpg",
    youtube: "https://www.youtube.com/embed/9Oywa7T6FY4?si=am2pA9TgqPWgYM_R"
  },
  {
    name: "Bendakaya Pulusu",
    description: "Okra cooked in spicy tamarind gravy.",
    img: "images/bendakaya_pulusu.jpg",
    youtube: "https://www.youtube.com/embed/nnF5dnXs3qk?si=1M37x4bI3r2Lcix2"
  },
  {
    name: "Aratikaya Vepudu",
    description: "Spicy raw banana fry with curry leaves.",
    img: "images/aratikaya.jpg",
    youtube: "https://www.youtube.com/embed/PWel3KTfV5s?si=qJkD7Wc9M_QaIxXs"
  },
  {
    name: "Perugu Pachadi",
    description: "Cooling yogurt chutney with vegetables.",
    img: "images/perugu_pachadi.jpg",
    youtube: "https://www.youtube.com/embed/-JMo9IzV7Jw"
  },
  {
    name: "Ravva Kesari",
    description: "Sweet semolina dessert flavored with ghee and saffron.",
    img: "images/ravva_kesari.jpg",
    youtube: "https://www.youtube.com/embed/d2FzVYJPTu8"
  },
  {
    name: "Bobbatlu (Puran Poli)",
    description: "Sweet flatbread stuffed with chana dal and jaggery.",
    img: "images/bobbatlu.jpg",
    youtube: "https://www.youtube.com/embed/Yf69QJHbVdw"
  },
  {
    name: "Boorelu",
    description: "Deep fried jaggery and dal stuffed sweet dumplings.",
    img: "images/boorelu.jpg",
    youtube: "https://www.youtube.com/embed/Wgxi5ECVRIU"
  },
  {
    name: "Pootharekulu",
    description: "Andhra signature sweet made of rice paper and jaggery.",
    img: "images/pootharekulu.jpg",
    youtube: "https://www.youtube.com/embed/ykZfOdDnqsc"
  },
  {
    name: "Jonna Rotte",
    description: "Traditional jowar roti served with spicy curries.",
    img: "images/jonna_rotte.jpg",
    youtube: "https://www.youtube.com/embed/uPzAnHGq2Tw"
  },
  {
    name: "Nimmakaya Pulihora",
    description: "Zesty lemon-flavored rice tempered with chilies.",
    img: "images/lemon_rice.jpg",
    youtube: "https://www.youtube.com/embed/yfZoRkggqKQ"
  },
  {
    name: "Gutti Beerakaya Curry",
    description: "Stuffed ridge gourd curry with groundnut masala.",
    img: "images/beerakaya.jpg",
    youtube: "https://www.youtube.com/embed/9CBZzV_4Akg"
  },
  {
    name: "Chintakaya Pachadi",
    description: "Tangy tamarind chutney with a spicy kick.",
    img: "images/chintakaya.jpg",
    youtube: "https://www.youtube.com/embed/lJp19kgkbSk"
  },
  {
    name: "Karam Dosa",
    description: "Spicy dosa topped with chutney podi and onion.",
    img: "images/karam_dosa.jpg",
    youtube: "https://www.youtube.com/embed/SC4vDNjJ0rQ"
  },
  {
    name: "Pesara Pappu Charu",
    description: "Light moong dal rasam perfect with hot rice.",
    img: "images/pesara_pappu.jpg",
    youtube: "https://www.youtube.com/embed/_yblphd8D9E"
  },
  {
    name: "Gongura Pappu",
    description: "Tangy lentils cooked with sorrel leaves.",
    img: "images/gongura_pappu.jpg",
    youtube: "https://www.youtube.com/embed/z33JIrLodrg"
  },
  {
    name: "Chakodi",
    description: "Crispy Andhra rice flour snack, spicy and crunchy.",
    img: "images/chakodi.jpg",
    youtube: "https://www.youtube.com/embed/MxzTh7bmfXw"
  }
];

// Inject food cards dynamically
const foodContainer = document.getElementById("foodContainer");

foodItems.forEach(item => {
  const card = document.createElement("div");
  card.classList.add("food-card");

  card.innerHTML = `
    <img src="${item.img}" alt="${item.name}">
    <div class="info">
      <h2>${item.name}</h2>
      <p>${item.description}</p>
      <button onclick="openVideo('${item.youtube}')">🎥 Watch Recipe</button>
    </div>
  `;

  foodContainer.appendChild(card);
});

// Modal functionality
const modal = document.getElementById("videoModal");
const iframe = document.getElementById("youtubeFrame");
const closeModal = document.getElementById("closeModal");

function openVideo(link) {
  iframe.src = link;
  modal.style.display = "flex";
}

closeModal.onclick = () => {
  modal.style.display = "none";
  iframe.src = ""; // Stop video when modal closes
};

window.onclick = (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
    iframe.src = "";
  }
};
