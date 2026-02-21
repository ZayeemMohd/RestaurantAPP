import Header from "./components/Header";
import Footer from "./components/Footer";
import { Outlet } from "react-router-dom";
import UserContext from "./utils/UserContext";
import { useEffect, useState } from "react";
import HotelListContext from "./utils/HotelListContext";

const AppLayout = () => {
  const [hotelList, setHotelList] = useState([]);
  const [filteredHotelList, setFilteredHotelList] = useState([]);

  const [username, setUsername] = useState();
  const [email, setEmail] = useState();
  //authentication
  useEffect(() => {
    const randomTrue = Math.random() < 0.3;
    if (!randomTrue) {
      setUsername("guest");
      setEmail("guestEmail.com");
      return;
    }
    const loggedInUser = {
      name: "Zayeem Mohd",
      email: "zayeem@gmail.com",
    };
    setUsername(loggedInUser.name);
    setEmail(loggedInUser.email);
  }, []);

  return (
    <div>
      <UserContext.Provider value={{ name: username, email: email }}>
        <HotelListContext.Provider
          value={{
            hotelList,
            setHotelList,
            filteredHotelList,
            setFilteredHotelList,
          }}
        >
          <Header />
          <Outlet />
          <Footer />
        </HotelListContext.Provider>
      </UserContext.Provider>
    </div>
  );
};

export default AppLayout;
