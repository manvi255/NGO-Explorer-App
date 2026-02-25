import React from "react";
import "../styles/BusSelector.css";

function BusSelector({ buses, selectedBus, onSelectBus }) {
    return (
        <div className="bus-selector-container">
            <h2>Select a Bus</h2>
            <div className="bus-grid">
                {buses.map((bus, index) => (
                    <div
                        key={index}
                        className={`bus-card ${selectedBus === bus.id ? "selected" : ""}`}
                        onClick={() => onSelectBus(bus.id)}
                    >
                        <div className="bus-icon">🚌</div>
                        <div className="bus-number">{bus.number}</div>
                        <div className="bus-route">{bus.route}</div>
                        <div className="bus-next-time">Departs: {bus.nextDeparture}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default BusSelector;
