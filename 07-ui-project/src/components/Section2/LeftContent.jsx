// import React from "react";

import Hero from "./Hero";
import LeftBottomConten from "./LeftBottomConten";

const LeftContent = () => {
  return (
    <div className="h-screen flex flex-col gap-5">
      <Hero />
      <LeftBottomConten />
    </div>
  );
};

export default LeftContent;