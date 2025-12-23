import { useState, useEffect } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import EyeDrop from "./components/EyeDrop";

import "./styles/main.css";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // Optional: check auth status on refresh
  useEffect(() => {
    // keep empty for now (you can connect /api/check-auth later)
  }, []);

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setCurrentPage("home");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home navigateTo={navigateTo} isLoggedIn={isLoggedIn} />;

      case "login":
        return <Login navigateTo={navigateTo} onLogin={handleLogin} />;

      case "register":
        return <Register navigateTo={navigateTo} />;

      case "dashboard":
        return isLoggedIn ? (
          <Dashboard user={user} onLogout={handleLogout} />
        ) : (
          <Login navigateTo={navigateTo} onLogin={handleLogin} />
        );

      case "eye-drop":
        return isLoggedIn ? (
          <EyeDrop user={user} />
        ) : (
          <Login navigateTo={navigateTo} onLogin={handleLogin} />
        );

      default:
        return <Home navigateTo={navigateTo} isLoggedIn={isLoggedIn} />;
    }
  };

  return (
    <div className="container">
      <Header
        navigateTo={navigateTo}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        currentPage={currentPage}
      />

      {renderPage()}

      {currentPage !== "dashboard" && currentPage !== "eye-drop" && <Footer />}
    </div>
  );
}

export default App;
