import React, { useEffect, useState } from "react";
import Pagination from "@components/Pagination";

function Home() {
  const [isDartMode, setIsDarkMode] = useState(
    window.matchMedia("(prefers-color-scheme:dark)").matches
  );
  useEffect(() => {
    const isMedia = window.matchMedia("(prefers-color-scheme:dark)");

    isMedia.addEventListener("change", (e) => {
      setIsDarkMode(e.matches);
    });
    return () =>
      isMedia.removeEventListener("change", (e) => {
        setIsDarkMode(e.matches);
      });
  }, []);

  console.log(isDartMode);

  return <>{/* <Pagination /> */}</>;
}

export default Home;
