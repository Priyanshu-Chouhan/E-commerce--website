import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Login } from "./pages/Login/Login";
import { Register } from "./pages/Register/Register";
import { WatchList } from "./pages/watchlist/Watchlist";
import { MainLayout } from "./layouts/MainLayout";
import Home from "./pages/Home/Home";
const App = () => {
  return (
    <Router>

      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
      </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/watchlist" element={<WatchList />} />
      </Routes>
    </Router>
  );
};

export default App;
