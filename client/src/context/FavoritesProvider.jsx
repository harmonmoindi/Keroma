import { useEffect, useMemo, useState } from "react";
import { useAuth } from "./authContext";
import { fetchFavorites, addFavorite, removeFavorite } from "../data/api";
import { FavoritesContext } from "./favoritesContext";

const EMPTY = [];

export default function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  // remember whose favorites these are, so one person's never show for another
  const [saved, setSaved] = useState({ userId: null, ids: EMPTY });

  const ids = saved.userId === userId ? saved.ids : EMPTY;
  const idSet = useMemo(() => new Set(ids), [ids]);

  // load the saved favorites whenever someone logs in
  useEffect(() => {
    if (userId == null) return;
    let cancelled = false;
    fetchFavorites()
      .then((data) => {
        if (!cancelled) setSaved({ userId, ids: data.ids });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [userId]);

  function change(mealId, add) {
    setSaved((prev) => {
      const base = prev.userId === userId ? prev.ids : EMPTY;
      const without = base.filter((id) => id !== mealId);
      return { userId, ids: add ? [mealId, ...without] : without };
    });
  }

  async function toggle(mealId) {
    if (userId == null) return;
    const add = !idSet.has(mealId);
    change(mealId, add); // update the screen straight away
    try {
      await (add ? addFavorite(mealId) : removeFavorite(mealId));
    } catch {
      change(mealId, !add); // it failed, so put the heart back
    }
  }

  const value = {
    ids,
    count: ids.length,
    has: (mealId) => idSet.has(mealId),
    toggle,
  };

  return (
    <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
  );
}