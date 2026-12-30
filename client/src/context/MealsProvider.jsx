import { useEffect, useState } from "react";
import { fetchMeals } from "../data/api";
import { shuffle } from "../utils/shuffle";
import { preloadImages } from "../utils/imageLoader";
import { MealsContext } from "./mealsContext";

export default function MealsProvider({ children }) {
  const [allMeals, setAllMeals] = useState([]);
  const [meals, setMeals] = useState([]);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let cancelled = false;
    fetchMeals()
      .then((data) => {
        if (cancelled) return;
        setAllMeals(data);
        setMeals(shuffle(data));
        setStatus("ready");
        // Warm Health Grab once when the catalogue first loads. The shared
        // loader cache is reused by the gallery's swipe-ahead preloader.
        void preloadImages(data.filter((meal) => meal.category === "health_grab"));
      })
      .catch(() => { if (!cancelled) setStatus("error"); });
    return () => { cancelled = true; };
  }, []);

  const reshuffle = () => setMeals(shuffle(allMeals));
  return (
    <MealsContext.Provider value={{ meals, status, reshuffle }}>
      {children}
    </MealsContext.Provider>
  );
}
