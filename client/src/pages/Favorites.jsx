import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useMeals } from "../context/mealsContext";
import { useFavorites } from "../context/favoritesContext";
import MealSlide from "../components/MealSlide";

function scrollByPage(el, direction) {
  if (el) el.scrollBy({ left: direction * el.clientWidth, behavior: "smooth" });
}

export default function Favorites() {
  const { meals } = useMeals();
  const { ids } = useFavorites();
  const [index, setIndex] = useState(0);
  const galleryRef = useRef(null);

  // saved meals, newest first
  const byId = new Map(meals.map((m) => [m.id, m]));
  const list = ids.map((id) => byId.get(id)).filter(Boolean);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "ArrowRight") scrollByPage(galleryRef.current, 1);
      if (e.key === "ArrowLeft") scrollByPage(galleryRef.current, -1);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="gallery-page favorites">
      <header className="gallery-bar">
        <Link to="/categories">← Back</Link>
        <h2>Favorites</h2>
        {list.length > 0 && (
          <span className="progress" aria-hidden="true">
            {Math.min(index + 1, list.length)} / {list.length}
          </span>
        )}
      </header>

      <div className="gallery-wrap">
        <button
          className="nav-btn prev"
          aria-label="Previous meal"
          onClick={() => scrollByPage(galleryRef.current, -1)}
        >
          ‹
        </button>

        <div
          className="gallery"
          ref={galleryRef}
          onScroll={(e) =>
            setIndex(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))
          }
        >
          {list.length === 0 && (
            <p className="empty">
              No favorites yet. Tap the heart on a meal to save it here.
            </p>
          )}
          {list.map((meal, i) => (
            <MealSlide key={meal.id} meal={meal} eager={i < 3} />
          ))}
        </div>

        <button
          className="nav-btn next"
          aria-label="Next meal"
          onClick={() => scrollByPage(galleryRef.current, 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}