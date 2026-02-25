function Header({ lastUpdated }) {
  return (
    <div className="header">
      <h1>Public Transport Tracker 🚌</h1>
      <p>Last Updated: {lastUpdated || "Not yet"}</p>
    </div>
  );
}

export default Header;