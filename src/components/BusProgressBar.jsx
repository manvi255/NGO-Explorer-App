import React, { useState, useEffect } from "react";
import { timeToMinutes } from "../utils/timeUtils";
import "../styles/BusProgressBar.css";

function BusProgressBar({ stops, currentTime, progressOffset = 0 }) {
    const [progress, setProgress] = useState(0);
    const [currentStopIndex, setCurrentStopIndex] = useState(-1);
    const [nextStopIndex, setNextStopIndex] = useState(0);

    useEffect(() => {
        if (!stops || stops.length < 2) {
            setProgress(0);
            setCurrentStopIndex(-1);
            return;
        }

        const currentMinutes = timeToMinutes(currentTime);

        let current = -1;
        let next = 0;

        for (let i = 0; i < stops.length; i++) {
            const stopMinutes = timeToMinutes(stops[i].time);
            if (stopMinutes <= currentMinutes) {
                current = i;
                next = i + 1;
            } else {
                break;
            }
        }

        setCurrentStopIndex(current);
        setNextStopIndex(next < stops.length ? next : stops.length - 1);

        if (current >= 0 && next < stops.length) {
            const currentStopTime = timeToMinutes(stops[current].time);
            const nextStopTime = timeToMinutes(stops[next].time);
            const timeBetween = nextStopTime - currentStopTime;
            const timePassed = currentMinutes - currentStopTime;
            const percent = timeBetween > 0 ? (timePassed / timeBetween) * 100 : 0;
            setProgress(Math.min(Math.max(percent, 0), 100));
        } else if (current >= stops.length - 1) {
            setProgress(100);
        } else if (current < 0) {
            setProgress(0);
        }
    }, [currentTime, stops]);

    return (
        <div className="progress-container">
            <div className="progress-info">
                <div className="progress-status">
                    <span className="status-label">Route Progress</span>
                    <span className="progress-percent">{Math.round(Math.max(0, progress))}%</span>
                </div>
            </div>

            <div className="stops-timeline">
                {stops.map((stop, index) => (
                    <div key={index} className="stop-item">
                        <div
                            className={`stop-marker ${index === currentStopIndex ? "current" : ""
                                } ${index < currentStopIndex ? "completed" : ""} ${index === nextStopIndex ? "next" : ""
                                }`}
                        >
                            {index === currentStopIndex && <span className="bus-icon">🚌</span>}
                            {index !== currentStopIndex && <span className="stop-number">{index + 1}</span>}
                        </div>
                        <div className="stop-details">
                            <div className="stop-name">{stop.name}</div>
                            <div className="stop-time">{stop.time}</div>
                            {index === currentStopIndex && (
                                <div className="stop-status">Current Stop</div>
                            )}
                            {index === nextStopIndex && currentStopIndex >= 0 && (
                                <div className="stop-status next">Next Stop</div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="progress-bar-wrapper">
                <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                </div>
            </div>

            <div className="current-status">
                {currentStopIndex >= 0 && currentStopIndex < stops.length && (
                    <div>
                        <p className="status-text">
                            🚌 Bus is at <strong>{stops[currentStopIndex].name}</strong>
                        </p>
                        {nextStopIndex < stops.length && (
                            <p className="next-stop-text">
                                ➜ Next stop: <strong>{stops[nextStopIndex].name}</strong> at{" "}
                                <strong>{stops[nextStopIndex].time}</strong>
                            </p>
                        )}
                    </div>
                )}
                {currentStopIndex < 0 && (
                    <p className="status-text">🚌 Bus has not started yet</p>
                )}
                {currentStopIndex >= stops.length - 1 && progress >= 100 && (
                    <p className="status-text">✓ Bus has completed its route</p>
                )}
            </div>
        </div>
    );
}

export default BusProgressBar;
