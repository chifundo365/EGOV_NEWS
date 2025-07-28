import React, { useEffect, useState } from "react";

const Clock: React.FC = () => {
  const [time, setTime] = useState<Date | null>(null);

  // Fetch accurate current time once
  const fetchTime = async () => {
    try {
      const res = await fetch("https://worldtimeapi.org/api/timezone/Africa/Blantyre");
      const data = await res.json();
      const serverTime = new Date(data.datetime);
      setTime(serverTime);
    } catch (error) {
      console.error("Failed to fetch time:", error);
    }
  };

  // On component mount
  useEffect(() => {
    fetchTime();
  }, []);

  // Local clock that updates every second
  useEffect(() => {
    if (!time) return;

    const interval = setInterval(() => {
      setTime((prevTime) =>
        prevTime ? new Date(prevTime.getTime() + 1000) : null
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [time]);

  return (
    <span>
      {time ? `${time.toLocaleTimeString("en-GB")}` : "Loading..."}
    </span>
  );
};

export default Clock;
