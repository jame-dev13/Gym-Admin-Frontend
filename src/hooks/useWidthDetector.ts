import { useEffect, useState } from "react";

type WidthDetector = {
  width: number;
  isSmall: boolean;
  isMedium: boolean;
  isLarge: boolean;
};

export const useWidthDetector = (): WidthDetector => {
  const [width, setWidth] = useState<number>(() => window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWidth(() => window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return {
    width,
    isSmall: width < 768,
    isMedium: width >= 768 && width < 1024,
    isLarge: width >= 1024,
  };
};
