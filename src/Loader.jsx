import { useState, useEffect } from "react";

export default function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2700);
    return () => clearTimeout(t);
  }, []);

  if (done) return null;

  return (
    <div className="loader" aria-hidden="true">
      <div className="loader-panel loader-top" />
      <div className="loader-panel loader-bottom" />
      <div className="loader-text">GON</div>
    </div>
  );
}
