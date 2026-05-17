// import React from "react";
import HeroText from "./HeroText";
import Arrow from "./Arrow";

const LeftContent = () => {
  return (
    <div className="w-1/3 h-full flex flex-col justify-between p-10">
      <HeroText  />
      <Arrow />
    </div>
  );
};

export default LeftContent;