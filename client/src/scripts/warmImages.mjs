import { meals } from "../src/data/meals.js";

// ask for photos the way a phone's browser does, so those versions get prepared
const ACCEPT = "image/avif,image/webp,image/apng,image/*,*/*;q=0.8";
let done = 0;

for (const m of meals) {
  const res = await fetch(m.image_url, { headers: { Accept: ACCEPT } });
  await res.arrayBuffer();
  done++;
  if (done % 50 === 0) console.log(`${done}/${meals.length}`);
}
console.log(`Requested ${done} images`);