import Cookies from "js-cookie";

export const isLoggedIn = () => {
  return Cookies.get("token") === "loggedin";
};

export const logout = () => {
  Cookies.remove("token");
};
