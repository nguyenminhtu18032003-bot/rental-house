import React, { useEffect } from "react";
import Header from "./Header";
import { useSelector, useDispatch } from "react-redux";
import { Outlet, useLocation } from "react-router-dom";
import { Search } from "./index";
import { Intro, Contact, BannerSlider } from "../../components";
import { path } from "../../ultils/constant";
import * as actions from "../../store/actions/auth";

const Home = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { isLoggedIn } = useSelector((state) => state.auth);
  const user = useSelector((state) => state.user);
  // console.log(user);

  return (
    //fixed top-0 left-0 right-0 bottom-0
    <div className="estate-shell w-full flex flex-col items-center justify-center h-full shadow-lg">
      <Header />
      {(location.pathname === "/" || location.pathname === path.HOME) && (
        <BannerSlider />
      )}
      {isLoggedIn &&
        location.pathname !== `/${path.CONTACT}` &&
        location.pathname !== `/${path.CHAT_ALL}` &&
        location.pathname !== `/${path.CHAT}` &&
        !location.pathname?.includes(path.DETAIL_POST) && (
          <div className="estate-container relative z-10 -mt-14 mb-8">
            <Search />
          </div>
        )}
      <div className="w-full ">
        <Outlet />
      </div>
      <div className="estate-container pb-10">
        {(location.pathname === "/" || location.pathname === path.HOME) && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.15fr_0.85fr]">
              {/* <Intro />
              <Contact /> */}
            </div>
          )}
      </div>
    </div>
  );
};
export default Home;
