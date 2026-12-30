import { useEffect, useMemo, useState } from "react";
import { getImageCandidates } from "../utils/imageLoader";

export default function MealImage({ meal, className, alt, loading = "lazy", decoding = "async" }) {
  const candidates = useMemo(
    () => getImageCandidates(meal.image_url, meal.category === "health_grab"),
    [meal.image_url, meal.category]
  );
  const [candidateIndex, setCandidateIndex] = useState(0);
  useEffect(() => setCandidateIndex(0), [meal.image_url]);
  if (!candidates.length) return null;
  return (
    <img
      className={className}
      src={candidates[candidateIndex]}
      alt={alt ?? meal.name}
      loading={loading}
      decoding={decoding}
      onError={() => setCandidateIndex((current) =>
        current + 1 < candidates.length ? current + 1 : current
      )}
    />
  );
}
