import { Link } from "react-router-dom";
import { useMeals } from "../context/mealsContext";
import { useAuth } from "../context/authContext";
import { FEEDBACK_ENABLED } from "../config";
import { useFavorites } from "../context/favoritesContext";
import { getImageCandidates } from "../utils/imageLoader";

const CATEGORIES = [
  { key: "breakfast", label: "Breakfast" },
  { key: "lunch_dinner", label: "Lunch & Dinner" },
  { key: "snacks", label: "Snacks & Fruits" },
  { key: "smoothies", label: "Smoothies" },
  { key: "health_grab", label: "Health Grab" },
  {
    key: "pets",
    label: "Pets",
    comingSoon: true,
    cover:
      "https://res.cloudinary.com/w6mugeo5/image/upload/f_auto,q_auto,c_fill,g_auto,w_800,h_600/pets-cover.jpg",
  },
];

export default function Categories() {
  const { logout } = useAuth();
  const { meals } = useMeals();
  const { count } = useFavorites();
  return (
    <main className="home">
      <header className="home-header">
        <h1>KEROMA</h1>
        <p>Kenyan Aroma</p>
        <div className="home-actions">
          <Link to="/favorites" className="link-btn">Favorites ({count})</Link>
          <button className="link-btn" onClick={logout}>Log out</button>
          <Link to="/account" className="link-btn">Account</Link>
          {FEEDBACK_ENABLED && (
            <Link to="/feedback" className="link-btn">Send feedback</Link>
          )}
        </div>
      </header>

      <nav className="tiles">
        {CATEGORIES.map((c) => {
          if (c.comingSoon) {
            return (
              <div
                key={c.key}
                className={`tile ${c.key} coming-soon`}
                aria-disabled="true"
                style={c.cover ? { "--img": `url("${c.cover}")` } : undefined}
              >
                <span className="tile-label">{c.label}</span>
                <span className="tile-count">Coming soon</span>
              </div>
            );
          }
          const items = meals.filter((m) => m.category === c.key);
          const cover = items[0];
          const coverLayers = cover
            ? getImageCandidates(cover.image_url, c.key === "health_grab")
                .map((url) => `url("${url}")`)
                .join(", ")
            : "";
          return (
            <Link
              key={c.key}
              to={`/gallery/${c.key}`}
              className={`tile ${c.key}`}
              style={cover ? { "--img": coverLayers } : undefined}
            >
              <span className="tile-label">{c.label}</span>
              <span className="tile-count">{items.length} {c.key === "health_grab" ? "items" : "meals"}</span>
            </Link>
          );
        })}
      </nav>
    </main>
  );
}