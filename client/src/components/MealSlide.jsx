import { shareMeal } from "../utils/share";
import { useFavorites } from "../context/favoritesContext";
import { Link } from "react-router-dom";
import { healthGrabInfo } from "../data/healthGrab";

// tiny version of the photo, used only for the blurred backdrop
const backdrop = (url) =>
  url.replace("c_limit,w_1200", "c_fill,g_auto,w_80,h_80,q_auto");

export default function MealSlide({ meal, eager = false }) {
  const { has, toggle } = useFavorites();
  const saved = has(meal.id);
  const isHealthGrab = meal.category === "health_grab";
  const slug = meal.file_name?.replace(/\.[^.]+$/, "");
  const summary = isHealthGrab ? healthGrabInfo[slug]?.purpose : null;

  return (
    <figure
      id={`meal-${meal.id}`}
      className="slide"
      style={{ "--img": `url("${backdrop(meal.image_url)}")` }}
    >
      <img
        src={meal.image_url}
        alt={meal.name}
        loading={eager ? "eager" : "lazy"}
      />
      <figcaption className={`name ${isHealthGrab ? "health-grab-name" : ""}`}>
        <span>{meal.name}</span>
        {isHealthGrab && (
          <>
            {summary && <span className="health-slide-summary">{summary}</span>}
            <Link className="health-learn-more" to={`/health-grab/${meal.id}`}>Learn more</Link>
          </>
        )}
      </figcaption>

      <button
        type="button"
        className={`fav-btn ${saved ? "on" : ""}`}
        aria-pressed={saved}
        aria-label={
          saved
            ? `Remove ${meal.name} from favorites`
            : `Save ${meal.name} to favorites`
        }
        onClick={() => toggle(meal.id)}
      >
        {saved ? "♥" : "♡"}
      </button>

      <button
        type="button"
        className="share-btn"
        onClick={() => shareMeal(meal)}
        aria-label={`Share ${meal.name}`}
      >
        Share
      </button>
    </figure>
  );
}