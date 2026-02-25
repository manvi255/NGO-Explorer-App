import { useEffect, useState } from "react";
import Header from "./components/Header";
import BusSelector from "./components/BusSelector";
import RouteDetailView from "./components/RouteDetailView";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("route-select");
  const [routes, setRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState("");
  const [selectedBus, setSelectedBus] = useState("");
  const [buses, setBuses] = useState([]);
  const [lastUpdated, setLastUpdated] = useState("");
  const [loading, setLoading] = useState(true);
  const [allBuses, setAllBuses] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch("/buses.json");
        const data = await response.json();

        setRoutes(data.routes);
        setAllBuses(data.buses);
        setLastUpdated(new Date().toLocaleTimeString());
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSelectRoute = (routeId) => {
    setSelectedRoute(routeId);

    const routeBuses = Object.values(allBuses)
      .filter((bus) => bus.routeId === routeId)
      .map((bus) => ({
        id: bus.id,
        number: bus.number,
        route: bus.route,
        nextDeparture: bus.stops[0]?.time || "",
      }));

    setBuses(routeBuses);
    setScreen("bus-select");
  };

  const handleSelectBus = (busId) => {
    setSelectedBus(busId);
    setScreen("route-detail");
  };

  const handleBackFromBusSelect = () => {
    setSelectedRoute("");
    setBuses([]);
    setScreen("route-select");
  };

  const handleBackFromDetail = () => {
    setSelectedBus("");
    setScreen("bus-select");
  };

  return (
    <div className="app-container">
      <Header lastUpdated={lastUpdated} />

      {screen === "route-select" && (
        <div className="screen-container">
          <div className="screen-content">
            <h2 className="screen-title">Select Your Route</h2>
            <div className="route-selector-wrapper">
              {loading ? (
                <p className="loading-text">Loading routes...</p>
              ) : (
                <div className="route-buttons-grid">
                  {routes.map((route) => (
                    <button
                      key={route.id}
                      className="route-button"
                      onClick={() => handleSelectRoute(route.id)}
                    >
                      <span className="route-icon">🚌</span>
                      <span className="route-text">{route.name}</span>
                      <span className="route-arrow">→</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {screen === "bus-select" && selectedRoute && (
        <div className="screen-container">
          <div className="screen-content">
            <button className="back-link" onClick={handleBackFromBusSelect}>
              ← Back to Routes
            </button>
            <BusSelector
              buses={buses}
              selectedBus={selectedBus}
              onSelectBus={handleSelectBus}
            />
          </div>
        </div>
      )}

      {screen === "route-detail" && selectedBus && (
        <RouteDetailView
          selectedRoute={selectedRoute}
          selectedBus={selectedBus}
          onBack={handleBackFromDetail}
        />
      )}
    </div>
  );
}

export default App;