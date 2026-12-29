import { useState, useEffect } from "react";
import { Globe2 } from "lucide-react";
export function Clock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Casablanca",
      timeStyle: "medium",
    });
    const update = () => setTime(format.format(new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="clock">
      <Globe2 size={18} /> Casablanca, MA <time>{time}</time>
    </span>
  );
}
