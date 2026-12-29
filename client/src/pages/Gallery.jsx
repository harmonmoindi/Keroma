import { useState, useRef, useEffect } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { useMeals } from "../context/mealsContext";
import { shuffle } from "../utils/shuffle";
import MealSlide from "../components/MealSlide";
import { healthGrabInfo, HEALTH_GRAB_FILTERS, HEALTH_GRAB_CONDITIONS } from "../data/healthGrab";

const TITLES = {
  breakfast: "Breakfast",
  lunch_dinner: "Lunch & Dinner",
  snacks: "Snacks & Fruits",
  smoothies: "Smoothies",
  health_grab: "Health Grab",
};

// To add a toggle: add an entry here (with the categories it appears in),
// and a list for the same key in scripts/tags.mjs
const FILTERS = [
  {
    key: "healthy",
    label: "Healthier",
    message: "You're in the healthy section.",
    categories: ["breakfast", "lunch_dinner", "snacks"],
  },
  {
    key: "light",
    label: "Light meals & salads",
    message: "Showing light meals and salads.",
    categories: ["lunch_dinner"],
  },
  {
    key: "no_meat",
    label: "No meat",
    message: "Showing meals without meat.",
    categories: ["lunch_dinner"],
  },
];

const PRELOAD_BEHIND = 1;

function scrollByPage(el, direction) {
  if (el) el.scrollBy({ left: direction * el.clientWidth, behavior: "smooth" });
}

export default function Gallery() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const sharedMeal = searchParams.get("meal"); // set when someone opens a shared link
  const { meals } = useMeals();
  const [activeTags, setActiveTags] = useState([]);
  const [shuffled, setShuffled] = useState(null);
  const [index, setIndex] = useState(0); // which meal is on screen
  const [healthType, setHealthType] = useState("all");
  const [healthCondition, setHealthCondition] = useState("all");
  const galleryRef = useRef(null);
  const preloaded = useRef(new Set());

  // only the toggles that belong to this category
  const isHealthGrab = category === "health_grab";
  const filters = isHealthGrab ? [] : FILTERS.filter((f) => f.categories.includes(category));
  const active = activeTags.filter((t) => filters.some((f) => f.key === t));

  // a freshly shuffled order while a toggle is on, the normal session order otherwise
  const source = shuffled ?? meals;
  const list = source.filter((m) => {
    if (m.category !== category) return false;
    if (!isHealthGrab) return active.every((t) => m.tags.includes(t));

    const slug = m.file_name?.replace(/\.[^.]+$/, "");
    const info = healthGrabInfo[slug];
    if (healthType !== "all" && !info?.tags?.includes(healthType)) return false;
    if (healthCondition !== "all") {
      const condition = HEALTH_GRAB_CONDITIONS.find((item) => item.key === healthCondition);
      if (!condition || !condition.tags.some((tag) => info?.tags?.includes(tag))) return false;
    }
    return true;
  });

  function toggleTag(key) {
    const next = activeTags.includes(key)
      ? activeTags.filter((t) => t !== key)
      : [...activeTags, key];
    setActiveTags(next);
    setShuffled(next.length > 0 ? shuffle(meals) : null);
  }

  function handleScroll(e) {
    const el = e.currentTarget;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  }

  async function surprise() {
    const el = galleryRef.current;
    if (!el || list.length < 2) return;

    let target = index;
    while (target === index) {
      target = Math.floor(Math.random() * list.length);
    }

    // get the photo ready first, so it is already there when we land
    const img = new Image();
    img.src = list[target].image_url;
    try {
      await img.decode();
    } catch {
      // show it anyway
    }
    el.scrollTo({ left: target * el.clientWidth, behavior: "auto" });
  }

  // jump back to the first meal whenever the filter or category changes
  useEffect(() => {
    galleryRef.current?.scrollTo({ left: 0 });
  }, [activeTags, category, healthType, healthCondition]);

  // a shared link: go straight to that meal (declared after the effect above on purpose)
  useEffect(() => {
    if (!sharedMeal) return;
    document
      .getElementById(`meal-${sharedMeal}`)
      ?.scrollIntoView({ inline: "start", block: "nearest" });
  }, [sharedMeal]);

  // download the next few photos before they are needed
  useEffect(() => {
    const saveData = navigator.connection?.saveData;
    const ahead = saveData ? 1 : 3;
    const from = Math.max(0, index - PRELOAD_BEHIND);
    const to = Math.min(list.length - 1, index + ahead);

    for (let i = from; i <= to; i++) {
      const url = list[i].image_url;
      if (preloaded.current.has(url)) continue;
      preloaded.current.add(url);
      const img = new Image();
      img.src = url;
      img.decode?.().catch(() => {});
    }
  }, [index, list]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "ArrowRight") scrollByPage(galleryRef.current, 1);
      if (e.key === "ArrowLeft") scrollByPage(galleryRef.current, -1);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className={`gallery-page ${category}`}>
      <header className="gallery-bar">
        <Link to="/categories">← Back</Link>
        <h2>{TITLES[category] ?? "Meals"}</h2>
        {list.length > 0 && (
          <span className="progress" aria-hidden="true">
            {Math.min(index + 1, list.length)} / {list.length}
          </span>
        )}
      </header>

      <div className={`filter-bar ${isHealthGrab ? "health-filter-bar" : ""}`} role="group" aria-label="Filters">
        <button
          type="button"
          className="chip surprise"
          onClick={surprise}
          disabled={list.length < 2}
        >
          Surprise me
        </button>
        {isHealthGrab && HEALTH_GRAB_FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            className={`chip ${healthType === f.key ? "on" : ""}`}
            aria-pressed={healthType === f.key}
            onClick={() => setHealthType(f.key)}
          >
            {f.label}
          </button>
        ))}
        {filters.map((f) => (
          <button
            key={f.key}
            className={`chip ${active.includes(f.key) ? "on" : ""}`}
            aria-pressed={active.includes(f.key)}
            onClick={() => toggleTag(f.key)}
          >
            {f.label}
          </button>
        ))}
        {isHealthGrab && (
          <label className="health-condition-control">
            <span>Explore by condition</span>
            <select value={healthCondition} onChange={(event) => setHealthCondition(event.target.value)}>
              <option value="all">All conditions</option>
              {HEALTH_GRAB_CONDITIONS.map((condition) => (
                <option key={condition.key} value={condition.key}>{condition.label}</option>
              ))}
            </select>
          </label>
        )}
      </div>

      {filters
        .filter((f) => active.includes(f.key))
        .map((f) => (
          <p key={f.key} className="filter-note" role="status">
            {f.message}
          </p>
        ))}

      <div className="gallery-wrap">
        <button
          className="nav-btn prev"
          aria-label="Previous item"
          onClick={() => scrollByPage(galleryRef.current, -1)}
        >
          ‹
        </button>

        <div className="gallery" ref={galleryRef} onScroll={handleScroll}>
          {list.length === 0 && (
            <p className="empty">No items match this filter yet.</p>
          )}
          {list.map((meal, i) => (
            <MealSlide
              key={meal.id}
              meal={meal}
              eager={i < 2 || String(meal.id) === sharedMeal}
            />
          ))}
        </div>

        <button
          className="nav-btn next"
          aria-label="Next item"
          onClick={() => scrollByPage(galleryRef.current, 1)}
        >
          ›
        </button>
      </div>
    </div>
  );
}