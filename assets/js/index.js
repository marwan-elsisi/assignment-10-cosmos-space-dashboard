// ===================== التنقل بين الأقسام =====================
const navBtns = document.querySelectorAll(".nav-link");
const appSection = document.querySelectorAll(".app-section");

const activeBtn =
  "nav-link flex items-center space-x-3 px-3 py-2.5 bg-blue-500/10 text-blue-400 rounded-lg font-medium transition-colors";
const inactiveBtn =
  "nav-link flex items-center space-x-3 px-3 py-2.5 text-slate-300 hover:bg-slate-800 rounded-lg font-medium transition-colors";

navBtns.forEach(function (button) {
  button.addEventListener("click", function (e) {
    e.preventDefault();
    const selectedSec = button.getAttribute("data-section");

    navBtns.forEach(function (btn) {
      btn.className = inactiveBtn;
      btn.setAttribute("aria-pressed", "false");
    });

    button.className = activeBtn;
    button.setAttribute("aria-pressed", "true");

    appSection.forEach(function (sec) {
      if (sec.getAttribute("data-section") == selectedSec) {
        sec.classList.remove("hidden");
      } else {
        sec.classList.add("hidden");
      }
    });
  });
});

// ===================== Launches =====================
const featuredLaunch = document.getElementById("featured-launch");

async function getLaunches() {
  try {
    const res = await fetch(
      "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10&mode=normal",
    );
    const data = await res.json();
    creatHeadLaunches(data.results);
    createFeaturedLaunch(data.results);
  } catch (err) {
    console.error("Failed to load launches:", err);
  }
}

function creatHeadLaunches(lanunches) {
  let cartona = ``;
  for (let i = 0; i < lanunches.length; i++) {
    cartona += `
  <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
        <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
          <img class="w-full h-full object-cover" src="${lanunches[i].image.image_url}" alt="${lanunches[i].name}" />
          <div class="absolute top-3 right-3">
            <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
              ${lanunches[i].status.abbrev}
            </span>
          </div>
        </div>
        <div class="p-5">
          <div class="mb-3">
            <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
              ${lanunches[i].name}
            </h4>
            <p class="text-sm text-slate-400 flex items-center gap-2">
              <i class="fas fa-building text-xs"></i>
              ${lanunches[i].launch_service_provider.name}
            </p>
          </div>
          <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-calendar text-slate-500 w-4"></i>
              <span class="text-slate-300">${lanunches[i].net.split("T")[0]}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-clock text-slate-500 w-4"></i>
              <span class="text-slate-300">${lanunches[i].net.split("T")[1].slice(0, 5)} UTC</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-rocket text-slate-500 w-4"></i>
              <span class="text-slate-300">${lanunches[i].rocket.configuration.name}</span>
            </div>
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
              <span class="text-slate-300 line-clamp-1">${lanunches[i].pad.name}</span>
            </div>
          </div>
          <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
            <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
              Details
            </button>
            <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
              <i class="far fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
  `;
  }
  const grid = document.getElementById("launches-grid");
  grid.innerHTML = cartona;
}

function createFeaturedLaunch(launche) {
  const launch = launche[0];

  const date = new Date(launch.net);

  const dateText = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  const timeText =
    date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "UTC",
    }) + " UTC";

  const daysLeft = Math.ceil((date - new Date()) / (1000 * 60 * 60 * 24));

  featuredLaunch.innerHTML = `
    <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
      <div class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
        <div class="flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-4">
              <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                <i class="fas fa-star"></i>
                Featured Launch
              </span>
              <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                ${launch.status.abbrev}
              </span>
            </div>
            <h3 class="text-3xl font-bold mb-3 leading-tight">
              ${launch.name}
            </h3>
            <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
              <div class="flex items-center gap-2">
                <i class="fas fa-building"></i>
                <span>${launch.launch_service_provider.name}</span>
              </div>
              <div class="flex items-center gap-2">
                <i class="fas fa-rocket"></i>
                <span>${launch.rocket.configuration.name}</span>
              </div>
            </div>
            <div class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
              <i class="fas fa-clock text-2xl text-blue-400"></i>
              <div>
                <p class="text-2xl font-bold text-blue-400">${daysLeft}</p>
                <p class="text-xs text-slate-400">Days Until Launch</p>
              </div>
            </div>
            <div class="grid xl:grid-cols-2 gap-4 mb-6">
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                  <i class="fas fa-calendar"></i>
                  Launch Date
                </p>
                <p class="font-semibold">${dateText}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                  <i class="fas fa-clock"></i>
                  Launch Time
                </p>
                <p class="font-semibold">${timeText}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                  <i class="fas fa-map-marker-alt"></i>
                  Location
                </p>
                <p class="font-semibold text-sm">${launch.pad.location.name}</p>
              </div>
              <div class="bg-slate-900/50 rounded-xl p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                  <i class="fas fa-globe"></i>
                  Country
                </p>
                <p class="font-semibold">${launch.pad.location.country.name}</p>
              </div>
            </div>
            <p class="text-slate-300 leading-relaxed mb-6">
              ${launch.mission.description}
            </p>
          </div>
          <div class="flex flex-col md:flex-row gap-3">
            <button class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
              <i class="fas fa-info-circle"></i>
              View Full Details
            </button>
            <div class="icons self-end md:self-center">
              <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                <i class="far fa-heart"></i>
              </button>
              <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                <i class="fas fa-bell"></i>
              </button>
            </div>
          </div>
        </div>
        <div class="relative">
          <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
            <img class="w-full h-full min-h-[400px] object-cover" src="${launch.image.image_url}" alt="${launch.name}" />
            <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
          </div>
        </div>
      </div>
    </div>
  `;
}

getLaunches();

// ===================== Today in Space (APOD) =====================
async function getApod() {
  const loading = document.getElementById("apod-loading");
  const image = document.getElementById("apod-image");

  // قبل الطلب: اظهر اللودنج واخفي الصورة
  loading.classList.remove("hidden");
  image.classList.add("hidden");

  try {
    const res = await fetch(
      "https://science.nasa.gov/wp-json/wp/v2/apod-basic",
    );

    if (!res.ok) {
      throw new Error("Server error: " + res.status);
    }

    const data = await res.json();
    const apod = data[0];

    document.getElementById("apod-title").textContent = apod.title;
    document.getElementById("apod-explanation").innerHTML = apod.explanation;
    image.src = apod.hdurl;
    document.getElementById("apod-date-detail").textContent = apod.date;
    document.getElementById("apod-date-info").textContent = apod.date;
    document.getElementById("apod-media-type").textContent = apod.media_type;
    document.getElementById("apod-copyright").innerHTML = "© " + apod.copyright;

    // اظهر الصورة بعد ما الداتا جت
    image.classList.remove("hidden");
  } catch (err) {
    console.error("Failed to load APOD:", err);
    document.getElementById("apod-title").textContent = "Failed to load image";
    document.getElementById("apod-explanation").textContent =
      "Please try again later.";
  } finally {
    // اخفي اللودنج في كل الحالات
    loading.classList.add("hidden");
  }
}

getApod();

// ===================== Planets =====================
let planets = [];

async function getPlanets() {
  try {
    const res = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets",
    );
    const data = await res.json();
    planets = data.bodies;
  } catch (err) {
    console.error("Failed to load planets:", err);
  }
}

getPlanets();

const cards = document.querySelectorAll(".planet-card");

cards.forEach(function (card) {
  card.addEventListener("click", function () {
    const name = card.getAttribute("data-planet-id");

    for (let i = 0; i < planets.length; i++) {
      if (planets[i].englishName.toLowerCase() === name) {
        const p = planets[i];

        // الصورة والاسم والوصف
        document.getElementById("planet-detail-image").src = p.image;
        document.getElementById("planet-detail-name").textContent = p.englishName;
        document.getElementById("planet-detail-description").textContent = p.description;

        // الصناديق الصغيرة
        document.getElementById("planet-distance").textContent =
          (p.semimajorAxis / 1000000).toFixed(1) + "M km";
        document.getElementById("planet-radius").textContent =
          p.meanRadius.toLocaleString() + " km";
        document.getElementById("planet-mass").textContent =
          p.mass.massValue + " × 10^" + p.mass.massExponent + " kg";
        document.getElementById("planet-density").textContent = p.density + " g/cm³";
        document.getElementById("planet-orbital-period").textContent =
          p.sideralOrbit + " days";
        document.getElementById("planet-rotation").textContent =
          p.sideralRotation + " hours";
        document.getElementById("planet-gravity").textContent = p.gravity + " m/s²";

        // الأقمار (null يعني مفيش أقمار)
        if (p.moons === null) {
          document.getElementById("planet-moons").textContent = 0;
        } else {
          document.getElementById("planet-moons").textContent = p.moons.length;
        }

        // Discovery Info
        if (p.discoveredBy === "") {
          document.getElementById("planet-discoverer").textContent =
            "Known since antiquity";
        } else {
          document.getElementById("planet-discoverer").textContent = p.discoveredBy;
        }

        if (p.discoveryDate === "") {
          document.getElementById("planet-discovery-date").textContent = "Ancient";
        } else {
          document.getElementById("planet-discovery-date").textContent =
            p.discoveryDate;
        }

        document.getElementById("planet-body-type").textContent = p.type;
        document.getElementById("planet-volume").textContent =
          p.vol.volValue + " × 10^" + p.vol.volExponent + " km³";

        // Orbital Characteristics
        document.getElementById("planet-perihelion").textContent =
          (p.perihelion / 1000000).toFixed(1) + "M km";
        document.getElementById("planet-aphelion").textContent =
          (p.aphelion / 1000000).toFixed(1) + "M km";
        document.getElementById("planet-eccentricity").textContent = p.eccentricity;
        document.getElementById("planet-inclination").textContent = p.inclination + "°";
        document.getElementById("planet-axial-tilt").textContent = p.axialTilt + "°";
        document.getElementById("planet-escape").textContent =
          (p.escape / 1000).toFixed(1) + " km/s";

        // الحرارة (عطارد راجعة 0 يعني مفيش داتا)
        if (p.avgTemp === 0) {
          document.getElementById("planet-temp").textContent = "N/A";
        } else {
          document.getElementById("planet-temp").textContent = p.avgTemp - 273 + "°C";
        }
      }
    }
  });
});
