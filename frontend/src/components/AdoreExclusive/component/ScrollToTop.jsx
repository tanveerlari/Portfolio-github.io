import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Ye component kuch render nahi karta (return null) —
// sirf ek "side effect" chalata hai: jab bhi URL (pathname) badle,
// window ko turant top pe scroll kar deta hai.
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]); // pathname badalte hi ye effect dobara chalega

  return null;
}

export default ScrollToTop;