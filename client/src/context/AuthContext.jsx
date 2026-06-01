import {
  createContext,
  useEffect,
  useState,
} from "react";



export const AuthContext =
  createContext();



const AuthProvider = ({ children }) => {

  const [user, setUser] =
    useState(null);

  const [token, setToken] =
    useState(
      localStorage.getItem("token")
    );



  // logout
  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    setUser(null);

    setToken(null);

  };



  useEffect(() => {

    const storedUser =
      localStorage.getItem("user");

    if (storedUser) {

      setUser(JSON.parse(storedUser));

    }

  }, []);




  return (

    <AuthContext.Provider
      value={{
        user,
        setUser,
        token,
        setToken,
        logout,
      }}
    >

      {children}

    </AuthContext.Provider>

  );

};



export default AuthProvider;