import { useEffect, useState } from "react";

// Splash screen: CSS fades it out on its own (~1.6s total);
// React just removes the node afterwards so it can never
// block clicks or scrolling.
export default function Splash() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2200); // safety net
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="splash"
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.animationName === "splash-out") setVisible(false);
      }}
    >
      <div className="splash-inner">
        <p className="splash-monogram">HT</p>
        <p className="splash-name">Hasnain Tahir</p>
        <p className="splash-role">MERN Stack Developer</p>
        <div className="splash-bar">
          <span></span>
        </div>
      </div>
    </div>
  );
}
