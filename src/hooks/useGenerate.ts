import type { User } from "../types/types";

const firstNames = ["Anna","Max","Sophie","Lucas","Emma","Liam","Olivia","Noah","Ava","Mason","Olha","Ivan","Maria","Dmytro","Yulia"];
const lastNames = ["Kowalski","Müller","Dubois","Silva","Chen","Smith","Johnson","Brown","Garcia","Martinez","Shevchenko","Kovalenko","Bondarenko","Tkachenko","Petrenko"];
const interestsPool = ["music","react","travel","photography","hiking","coding","gaming","cooking","art","sports","dance","design","reading","movies","fitness","javascript","typescript","nature"];

const CITIES = [
  { lat: 50.4501, lon: 30.5234 }, { lat: 49.8397, lon: 24.0297 }, { lat: 46.4825, lon: 30.7233 },
  { lat: 49.9935, lon: 36.2304 }, { lat: 48.4647, lon: 35.0462 }, { lat: 52.2297, lon: 21.0122 },
  { lat: 52.5200, lon: 13.4050 }, { lat: 48.8566, lon: 2.3522 },  { lat: 51.5074, lon: -0.1278 },
  { lat: 40.4168, lon: -3.7038 }, { lat: 41.9028, lon: 12.4964 }, { lat: 52.3676, lon: 4.9041 },
  { lat: 50.0755, lon: 14.4378 }, { lat: 48.2082, lon: 16.3738 }, { lat: 47.4979, lon: 19.0402 },
  { lat: 59.3293, lon: 18.0686 }, { lat: 40.7128, lon: -74.0060 }, { lat: 34.0522, lon: -118.2437 },
  { lat: 41.8781, lon: -87.6298 }, { lat: 43.6532, lon: -79.3832 }, { lat: 19.4326, lon: -99.1332 },
  { lat: 35.6895, lon: 139.6917 }, { lat: 28.6139, lon: 77.2090 },  { lat: 31.2304, lon: 121.4737 },
  { lat: 39.9042, lon: 116.4074 }, { lat: 19.0760, lon: 72.8777 },  { lat: 37.5665, lon: 126.9780 },
  { lat: 13.7563, lon: 100.5018 }, { lat: 1.3521,  lon: 103.8198 }, { lat: -23.5505, lon: -46.6333 },
  { lat: -34.6037, lon: -58.3816 }, { lat: 30.0444, lon: 31.2357 },  { lat: 6.5244,  lon: 3.3792 },
  { lat: -33.8688, lon: 151.2093 }, { lat: -37.8136, lon: 144.9631 },
];

function rand(max: number) { return Math.floor(Math.random() * max); }
function randFloat(min: number, max: number) { return Math.random() * (max - min) + min; }


export async function generateUsersAsync(total = 10000, batchSize = 1000, jitterDeg = 0.2): Promise<User[]> {
  const out: User[] = [];
  const batches = Math.ceil(total / batchSize);
  for (let b = 0; b < batches; b++) {
    const start = b * batchSize;
    const end = Math.min(total, start + batchSize);
    for (let i = start; i < end; i++) {
      const name = `${firstNames[rand(firstNames.length)]} ${lastNames[rand(lastNames.length)]}`;
      const city = CITIES[rand(CITIES.length)];
      const lat = parseFloat((city.lat + randFloat(-jitterDeg, jitterDeg)).toFixed(6));
      const lon = parseFloat((city.lon + randFloat(-jitterDeg, jitterDeg)).toFixed(6));
      const k = 1 + rand(4);
      const interests: string[] = [];
      while (interests.length < k) {
        const it = interestsPool[rand(interestsPool.length)];
        if (!interests.includes(it)) interests.push(it);
      }
      out.push({ id: i + 1, name, lat, lon, interests } as User);
    }

    await new Promise((r) => setTimeout(r, 0));
  }
  return out;
}