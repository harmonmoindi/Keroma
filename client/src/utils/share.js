export async function shareMeal(meal) {
  const url = `${window.location.origin}/gallery/${meal.category}?meal=${meal.id}`;
  const text = meal.category === "health_grab"
    ? `Learn about ${meal.name} on Keroma.`
    : `How about ${meal.name} today? Found it on Keroma.`;

  if (navigator.share) {
    try {
      await navigator.share({ title: "Keroma", text, url });
    } catch {
      // the person closed the share sheet
    }
    return;
  }

  // no share sheet (most computers): open a WhatsApp message instead
  window.open(
    `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`,
    "_blank",
    "noopener"
  );
}
