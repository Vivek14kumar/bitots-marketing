/**
 * Service areas shown on CityServiceMap (/locations/[city]). Geography only: pin positions and the
 * localities each area takes in. Base map shapes live in src/data/cityMaps.js.
 *
 * `label` places the pin's name relative to its dot (right | left | top | bottom) so names never collide;
 * re-check with the overlap test after moving a pin. `hubId` is the default selection and the point the
 * dashed connectors run from.
 */

export const CITY_SERVICES = "HIMS · LIMS · RIS · Pharmacy · ABDM & Ayushman Bharat";
export const AREA_SUPPORT = "On-site onboarding & live support";

export const CITY_SERVICE_AREAS = {
  mumbai: {
    name: "Mumbai",
    attribution: "Map data © OpenStreetMap contributors, Natural Earth",
    hubId: "bandra-andheri",
    areas: [
      {
        id: "south-mumbai",
        name: "South Mumbai",
        lonLat: [72.828, 18.935],
        label: "right",
        localities: "Colaba · Fort · Marine Lines · Girgaon · Malabar Hill",
      },
      {
        id: "bandra-andheri",
        name: "Bandra–Andheri",
        lonLat: [72.845, 19.09],
        label: "left",
        localities: "Bandra · Khar · Santacruz · Vile Parle · Andheri",
      },
      {
        id: "borivali-mira-road",
        name: "Borivali–Mira Road",
        short: "Borivali–Mira Rd",
        lonLat: [72.862, 19.25],
        label: "left",
        localities: "Goregaon · Malad · Kandivali · Borivali · Dahisar · Mira–Bhayandar",
      },
      {
        id: "thane",
        name: "Thane",
        lonLat: [72.978, 19.2],
        label: "top",
        localities: "Thane West · Thane East · Ghodbunder Road · Kalwa",
      },
      {
        id: "navi-mumbai",
        name: "Navi Mumbai",
        lonLat: [73.015, 19.05],
        label: "right",
        localities: "Vashi · Nerul · Belapur · Kharghar · Panvel",
      },
      {
        id: "kalyan-dombivli",
        name: "Kalyan–Dombivli",
        short: "Kalyan",
        lonLat: [73.11, 19.228],
        label: "bottom",
        localities: "Kalyan · Dombivli · Ulhasnagar · Ambernath",
      },
    ],
    geoLabels: [
      { text: "Arabian Sea", lonLat: [72.735, 19.0], tone: "water" },
      { text: "Thane Creek", lonLat: [72.962, 19.115], tone: "water", vertical: true },
    ],
    legend: [{ kind: "road", text: "Express highways" }],
  },

  noida: {
    name: "Noida",
    attribution: "Map data © OpenStreetMap contributors",
    hubId: "noida-18-62",
    areas: [
      {
        id: "noida-18-62",
        name: "Noida Sector 18 / 62",
        short: "Noida Sec 18 / 62",
        lonLat: [77.345, 28.595],
        label: "left",
        localities: "Sector 18 · Sector 62 · central Noida sectors",
      },
      {
        id: "noida-expressway",
        name: "Noida Expressway",
        lonLat: [77.4, 28.5],
        label: "left",
        localities: "Sectors 104 · 128 · 137 · 150 along the Noida–Greater Noida Expressway",
      },
      {
        id: "greater-noida-west",
        name: "Greater Noida West",
        short: "Gr. Noida West",
        lonLat: [77.435, 28.6],
        label: "right",
        localities: "Noida Extension · Gaur City · Techzone 4",
      },
      {
        id: "greater-noida",
        name: "Greater Noida",
        lonLat: [77.505, 28.465],
        label: "top",
        localities: "Pari Chowk · Knowledge Park · Alpha · Beta · Gamma sectors",
      },
      {
        id: "ghaziabad",
        name: "Ghaziabad",
        lonLat: [77.44, 28.67],
        label: "right",
        localities: "Indirapuram · Vaishali · Vasundhara · Raj Nagar",
      },
    ],
    geoLabels: [
      { text: "Delhi", lonLat: [77.245, 28.64], tone: "region" },
      { text: "Yamuna", lonLat: [77.3, 28.47], tone: "water" },
      { text: "Hindon", lonLat: [77.46, 28.545], tone: "water" },
    ],
    legend: [
      { kind: "river", text: "Yamuna & Hindon" },
      { kind: "road", text: "Expressways" },
    ],
  },

  bihar: {
    name: "Bihar",
    attribution: "Map data: Natural Earth",
    hubId: "patna",
    areas: [
      {
        id: "patna",
        name: "Patna",
        tag: "Primary hub",
        lonLat: [85.14, 25.6],
        label: "left",
        localities: "Patna city · Danapur · Phulwari Sharif · Patna district",
      },
      {
        id: "vaishali-hajipur",
        name: "Vaishali / Hajipur",
        lonLat: [85.25, 25.82],
        label: "right",
        localities: "Hajipur · Vaishali district",
      },
      {
        id: "muzaffarpur",
        name: "Muzaffarpur",
        lonLat: [85.39, 26.12],
        label: "left",
        localities: "Muzaffarpur city and district",
      },
      {
        id: "gaya",
        name: "Gaya",
        lonLat: [85.0, 24.79],
        label: "right",
        localities: "Gaya · Bodh Gaya · Gaya district",
      },
      {
        id: "bhagalpur",
        name: "Bhagalpur",
        lonLat: [86.98, 25.25],
        label: "bottom",
        localities: "Bhagalpur city and district",
      },
      {
        id: "darbhanga",
        name: "Darbhanga",
        lonLat: [85.9, 26.15],
        label: "right",
        localities: "Darbhanga city and district",
      },
      {
        id: "purnia",
        name: "Purnia",
        lonLat: [87.47, 25.78],
        label: "right",
        localities: "Purnia city and district",
      },
    ],
    geoLabels: [
      { text: "Nepal", lonLat: [85.2, 27.35], tone: "region" },
      { text: "Jharkhand", lonLat: [85.6, 23.85], tone: "region" },
      { text: "Uttar\nPradesh", lonLat: [83.7, 26.45], tone: "region" },
      { text: "Ganga", lonLat: [85.7, 25.36], tone: "water" },
    ],
    legend: [{ kind: "river", text: "Ganga and major rivers" }],
  },
};
