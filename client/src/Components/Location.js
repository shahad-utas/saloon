import React, { useEffect, useState } from "react";

const Location = () => {
  const [location, setLocation] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Location services are not supported on this device.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        setError("Location permission was not granted.");
      }
    );
  }, []);

  return (
    <div className="location-widget">
      <h5 className="mb-2">Your Location 📍</h5>
      {location ? (
        <p className="mb-0 text-muted">
          Latitude: {location.lat.toFixed(4)} <br />
          Longitude: {location.lng.toFixed(4)}
        </p>
      ) : (
        <p className="mb-0 text-muted">{error || "Loading location..."}</p>
      )}
    </div>
  );
};

export default Location;
