import React, { memo } from "react";
import { ProvinceButton } from "./index";
import { location } from "../ultils/constant";

const Province = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-10 w-full">
      {location.map((item) => {
        return (
          <ProvinceButton
            key={item.id}
            name={item.name}
            image={item.image}
            provinceCode={item.provinceCode}
          />
        );
      })}
    </div>
  );
};

export default Province;
