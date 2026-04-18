// ── Site info panel ──────────────────────────────────────────
const siteData = {
  taj: {
    title: "Taj Mahal",
    badge: "UNESCO World Heritage Site",
    text: "The Taj Mahal is a white marble mausoleum in Agra, built by Mughal Emperor Shah Jahan between 1632 and 1653 in memory of his beloved wife Mumtaz Mahal. Considered the finest example of Mughal architecture, it blends Persian, Ottoman Turkish, and Indian styles into a perfect symmetrical masterpiece. Over 20,000 artisans and craftsmen worked on its construction, and precious stones from across Asia were inlaid into its marble walls.",
    facts: [
      { icon: "🏗️", text: "Construction took 22 years (1631–1653)" },
      { icon: "👷", text: "22,000 workers and artisans from across Asia" },
      { icon: "💎", text: "Inlaid with 28 types of precious and semi-precious stones" },
      { icon: "🌅", text: "The marble changes colour — pink at dawn, white at noon, golden at dusk" },
      { icon: "🕌", text: "The four minarets tilt slightly outward to protect the tomb if they fall" }
    ],
    stats: [
      { label: "Location", value: "Agra, Uttar Pradesh" },
      { label: "Built", value: "1632 – 1653 CE" },
      { label: "Style", value: "Mughal Architecture" },
      { label: "Visitors/Year", value: "7–8 Million" }
    ]
  },
  hampi: {
    title: "Hampi",
    badge: "UNESCO World Heritage Site",
    text: "Hampi was the capital of the Vijayanagara Empire, one of the greatest Hindu kingdoms in Indian history, from the 14th to 16th century. Spread across a surreal boulder-strewn landscape on the banks of the Tungabhadra River, Hampi contains over 1,600 surviving monuments including temples, markets, royal pavilions, and elephant stables. The city was once one of the wealthiest and most populous in the world before it was sacked in 1565.",
    facts: [
      { icon: "🏯", text: "Over 1,600 monuments spread across 4,100 hectares" },
      { icon: "👑", text: "Was the 2nd largest city in the world in the 15th century" },
      { icon: "⚔️", text: "Destroyed in 1565 after the Battle of Talikota" },
      { icon: "🛕", text: "Virupaksha Temple has been in continuous worship for over 700 years" },
      { icon: "🪨", text: "The landscape features unique natural granite boulder formations" }
    ],
    stats: [
      { label: "Location", value: "Karnataka" },
      { label: "Period", value: "14th – 16th Century" },
      { label: "Style", value: "Dravidian Architecture" },
      { label: "UNESCO Listed", value: "1986" }
    ]
  },
  ajanta: {
    title: "Ajanta Caves",
    badge: "UNESCO World Heritage Site",
    text: "The Ajanta Caves are 30 rock-cut Buddhist cave monuments carved into the horseshoe-shaped cliff face of the Waghora River gorge in Maharashtra. Dating from the 2nd century BCE to the 6th century CE, they contain some of the finest surviving examples of ancient Indian art. The caves served as monsoon retreats and places of worship for Buddhist monks. The murals inside are considered masterpieces of Buddhist religious art and among the greatest paintings of antiquity.",
    facts: [
      { icon: "🪨", text: "30 caves carved over 800+ years across two phases" },
      { icon: "🎨", text: "Murals painted using natural pigments, still vibrant after 1,500 years" },
      { icon: "🧘", text: "Used as monsoon retreats by Buddhist monks" },
      { icon: "🔦", text: "Rediscovered in 1819 by British officer John Smith while tiger hunting" },
      { icon: "🙏", text: "Contains both Hinayana and Mahayana Buddhist art" }
    ],
    stats: [
      { label: "Location", value: "Aurangabad, Maharashtra" },
      { label: "Period", value: "2nd BCE – 6th CE" },
      { label: "Style", value: "Rock-cut Buddhist" },
      { label: "UNESCO Listed", value: "1983" }
    ]
  },
  qutub: {
    title: "Qutub Minar",
    badge: "UNESCO World Heritage Site",
    text: "The Qutub Minar is a 72.5-metre soaring minaret of red sandstone and marble in New Delhi, built by Qutb ud-Din Aibak of the Delhi Sultanate beginning in 1193 CE. It is the tallest brick minaret in the world and a stunning example of early Indo-Islamic architecture. The tower features intricate calligraphic inscriptions from the Quran and geometric patterns across five tapering storeys. It stands within the Qutub complex, which also contains India's first mosque and the famous rust-free Iron Pillar.",
    facts: [
      { icon: "📐", text: "72.5 metres tall with 379 spiral steps inside" },
      { icon: "🔴", text: "Built from red sandstone with white marble detailing" },
      { icon: "🔩", text: "The Iron Pillar nearby is 1,600 years old and has never rusted" },
      { icon: "🕌", text: "Adjacent Quwwat-ul-Islam mosque was India's first mosque" },
      { icon: "📖", text: "Each storey has a balcony with Quranic calligraphic inscriptions" }
    ],
    stats: [
      { label: "Location", value: "New Delhi" },
      { label: "Built", value: "1193 CE" },
      { label: "Style", value: "Indo-Islamic" },
      { label: "Height", value: "72.5 metres" }
    ]
  },
  mysore: {
    title: "Mysore Palace",
    badge: "National Heritage Monument",
    text: "Mysore Palace is the official residence of the Wadiyar dynasty, the former royal family of the Kingdom of Mysore. Built in 1912 by architect Henry Irwin, the current structure is a magnificent blend of Hindu, Muslim, Rajput, and Gothic architectural styles — a movement called Indo-Saracenic. It is one of the most visited monuments in India after the Taj Mahal. The palace is especially famous for its spectacular Dasara celebrations when it is illuminated by nearly 100,000 light bulbs.",
    facts: [
      { icon: "💡", text: "Illuminated by 100,000 light bulbs every Sunday and during Dasara" },
      { icon: "🏰", text: "Contains 12 Hindu temples on its premises" },
      { icon: "🎨", text: "Interior features stained glass ceilings and mosaic floors" },
      { icon: "👑", text: "Houses the golden throne used during the Dasara festival" },
      { icon: "🏗️", text: "Previous palace burned down in 1897; current one built in 1912" }
    ],
    stats: [
      { label: "Location", value: "Mysuru, Karnataka" },
      { label: "Built", value: "1912 CE" },
      { label: "Style", value: "Indo-Saracenic" },
      { label: "Visitors/Year", value: "~6 Million" }
    ]
  },
  konark: {
    title: "Sun Temple, Konark",
    badge: "UNESCO World Heritage Site",
    text: "The Konark Sun Temple is a 13th-century monument in Odisha, built by King Narasimhadeva I of the Eastern Ganga dynasty around 1250 CE. The entire temple is designed as a colossal stone chariot of the Sun God Surya, complete with 24 intricately carved wheels (each acting as a sundial) and seven horses. It is a supreme example of Kalinga architecture and one of the most remarkable temples in India. The temple was called the Black Pagoda by European sailors who used it as a navigational landmark.",
    facts: [
      { icon: "☀️", text: "Each of the 24 carved wheels functions as an accurate sundial" },
      { icon: "⚓", text: "Called 'Black Pagoda' by European sailors as a navigation landmark" },
      { icon: "🐴", text: "Seven horses represent the seven days of the week" },
      { icon: "🏗️", text: "The main tower (shikhara) has partially collapsed over centuries" },
      { icon: "🧲", text: "Legend says a massive magnet at the top kept the idol levitating" }
    ],
    stats: [
      { label: "Location", value: "Puri, Odisha" },
      { label: "Built", value: "~1250 CE" },
      { label: "Style", value: "Kalinga Architecture" },
      { label: "UNESCO Listed", value: "1984" }
    ]
  }
};

function showSiteInfo(siteKey) {
  const site = siteData[siteKey];
  if (!site) return;

  document.getElementById("infoTitle").textContent = site.title;
  document.getElementById("infoBadge").textContent = site.badge;
  document.getElementById("infoText").textContent = site.text;

  // Facts
  document.getElementById("infoFacts").innerHTML = site.facts.map(f =>
    `<div class="info-fact">
      <span class="info-fact-icon">${f.icon}</span>
      <span>${f.text}</span>
    </div>`
  ).join('');

  // Stats sidebar
  document.getElementById("infoSide").innerHTML = site.stats.map(s =>
    `<div class="info-stat">
      <div class="info-stat-label">${s.label}</div>
      <div class="info-stat-value">${s.value}</div>
    </div>`
  ).join('');

  const panel = document.getElementById("infoPanel");
  panel.classList.add("show");
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}