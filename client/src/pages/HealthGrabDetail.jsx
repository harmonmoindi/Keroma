import { Link, useParams } from "react-router-dom";
import { useMeals } from "../context/mealsContext";
import { healthGrabInfo } from "../data/healthGrab";

const slugOf = (fileName = "") => fileName.replace(/\.[^.]+$/, "");

export default function HealthGrabDetail() {
  const { mealId } = useParams();
  const { meals } = useMeals();
  const meal = meals.find((item) => String(item.id) === mealId && item.category === "health_grab");
  const info = meal ? healthGrabInfo[slugOf(meal.file_name)] : null;

  if (!meal) {
    return (
      <main className="health-detail-page">
        <header className="gallery-bar"><Link to="/gallery/health_grab">← Back to Health Grab</Link></header>
        <p className="health-detail-empty">This Health Grab item could not be found.</p>
      </main>
    );
  }

  return (
    <main className="health-detail-page health_grab">
      <header className="gallery-bar health-detail-bar">
        <Link to="/gallery/health_grab">← Back to Health Grab</Link>
        <h2>{meal.name}</h2>
      </header>

      <article className="health-detail-content">
        <img className="health-detail-image" src={meal.image_url} alt={meal.name} />
        <div className="health-detail-copy">
          <p className="health-detail-eyebrow">HEALTH GRAB GUIDE</p>
          <h1>{meal.name}</h1>
          {info ? (
            <>
              <section>
                <h2>What is it?</h2>
                <p>{info.purpose}</p>
              </section>
              <section>
                <h2>When to consider it</h2>
                <ul>{info.whenToConsider.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
              <section>
                <h2>Natural food sources</h2>
                <ul>{info.foodSources.map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
              <section>
                <h2>Possible deficiency information</h2>
                <p>{info.deficiencyInformation}</p>
              </section>
              <section className="health-safety">
                <h2>Important considerations</h2>
                <p>{info.safety}</p>
              </section>
            </>
          ) : (
            <section>
              <p>We are preparing the educational guide for this item. Please check back soon.</p>
            </section>
          )}
          <p className="health-disclaimer">
            Health information is general education, not a diagnosis or personalised treatment plan.
            Food is usually the first source of nutrients. Supplements are not automatically needed
            and may interact with medicines or medical conditions. Seek advice from a qualified
            healthcare professional when deciding whether to supplement.
          </p>
        </div>
      </article>
    </main>
  );
}
