import React, { createContext, useContext, useState } from "react";
// Context를 통해 로그인 정보(authUser)를 전체 앱에서 공유
export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const initialAuthUser = localStorage.getItem("Users");
  const [authUser, setAuthUser] = useState(
    initialAuthUser ? JSON.parse(initialAuthUser) : undefined
  );
  return (
    // Porvider로 감싸 authUser, setAuthUser를 모든 컴포넌트에서 사용 가능하게 전달
    <AuthContext.Provider value={{ authUser, setAuthUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
