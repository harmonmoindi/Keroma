import { Routes, Route } from "react-router-dom";
import MealsProvider from "./context/MealsProvider";
import AuthProvider from "./context/AuthProvider";
import FavoritesProvider from "./context/FavoritesProvider";
import { useMeals } from "./context/mealsContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Privacy from "./pages/Privacy";
import Categories from "./pages/Categories";
import Gallery from "./pages/Gallery";
import HealthGrabDetail from "./pages/HealthGrabDetail";
import Favorites from "./pages/Favorites";
import Feedback from "./pages/Feedback";
import Account from "./pages/Account";
import Goodbye from "./pages/Goodbye";

function Gate({ children }) {
  const { status } = useMeals();

  if (status === "loading") {
    return (
      <p className="status">
        Loading meals…
        <br />
        The server can take up to a minute to wake up on the first visit.
      </p>
    );
  }
  if (status === "error") {
    return (
      <p className="status">
        Couldn't load the meals. Check that the server is running, then refresh.
      </p>
    );
  }
  return children;
}

// pages that need a logged-in user
const guard = (page) => <ProtectedRoute>{page}</ProtectedRoute>;

export default function App() {
  return (
    <MealsProvider>
      <Gate>
        <AuthProvider>
          <FavoritesProvider>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/goodbye" element={<Goodbye />} />

              <Route path="/categories" element={guard(<Categories />)} />
              <Route path="/gallery/:category" element={guard(<Gallery />)} />
              <Route path="/health-grab/:mealId" element={guard(<HealthGrabDetail />)} />
              <Route path="/favorites" element={guard(<Favorites />)} />
              <Route path="/feedback" element={guard(<Feedback />)} />
              <Route path="/account" element={guard(<Account />)} />
            </Routes>
          </FavoritesProvider>
        </AuthProvider>
      </Gate>
    </MealsProvider>
  );
}