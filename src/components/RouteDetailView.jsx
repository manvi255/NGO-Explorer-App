import React, { useState, useEffect } from "react";
import BusProgressBar from "./BusProgressBar";
import "../styles/RouteDetailView.css";

function RouteDetailView({ selectedRoute, selectedBus, onBack }) {
    const [currentTime, setCurrentTime] = useState("");
    const [busDetails, setBusDetails] = useState(null);
    const [progressOffset, setProgressOffset] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setCurrentTime(
                now.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                })
            );
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const fetchBusData = async () => {
            setLoading(true);
            try {
                const response = await fetch("/buses.json");
                const data = await response.json();
                const busData = data.buses[selectedBus];

                if (busData) {
                    const randomOffset = Math.floor(Math.random() * 40) - 20;
                    setProgressOffset(randomOffset);

                    const now = new Date();
                    const adjustedStops = busData.stops.map((stop, index) => {
                        const minutesFromNow = randomOffset + (index * 15);
                        const stopTime = new Date(now.getTime() + minutesFromNow * 60000);
                        return {
                            ...stop,
                            time: stopTime.toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                            }),
                        };
                    });

                    setBusDetails({
                        ...busData,
                        stops: adjustedStops,
                    });
                } else {
                    console.error("Bus not found");
                }
            } catch (error) {
                console.error("Error loading bus data:", error);
            } finally {
                setLoading(false);
            }
        };

        if (selectedBus) {
            fetchBusData();
        }
    }, [selectedBus]);

    if (loading || !busDetails) {
        return <div className="loading">Loading bus details...</div>;
    }

    return (
        <div className="route-detail-container">
            <div className="route-header">
                <button className="back-btn" onClick={onBack}>
                    ← Back
                </button>
                <div className="route-title">
                    <h1>{busDetails.number}</h1>
                    <p className="route-name">{busDetails.route}</p>
                </div>
                <div className="current-time">{currentTime}</div>
            </div>

            <div className="route-info-banner">
                <div className="info-item">
                    <span className="info-label">Current Location:</span>
                    <span className="info-value">{busDetails.currentLocation}</span>
                </div>
                <div className="info-divider"></div>
                <div className="info-item">
                    <span className="info-label">Status:</span>
                    <span className="info-value status-active">● In Service</span>
                </div>
            </div>

            <BusProgressBar
                stops={busDetails.stops}
                currentTime={currentTime}
                progressOffset={progressOffset}
            />
        </div>
    );
}

export default RouteDetailView;
