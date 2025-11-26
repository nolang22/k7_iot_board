import { useEffect } from "react";
import { useAuthStore } from "./stores/auth.store";
import { userApi } from "./apis/user/user.api";
import { Link, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import OAuth2CallbackPage from "./pages/auth/OAuth2CallbackPage";
import { GlobalStyle } from "./styles/global";
import Layout from "./components/layout/Layout";

export default function App() {
  const { isInitialized, accessToken, user, setUser } = useAuthStore();

  useEffect(() => {
    console.log(isInitialized);
    if (!isInitialized) return;
    if (!accessToken) return;
    if (user) return;

    (async () => {
      if (accessToken && !user) {
        const me = await userApi.me();
        if (me.success && me.data) {
          setUser(me.data);
        }
      }
    })();
  }, [isInitialized, accessToken]);

  if (!isInitialized) {
    return <div>로딩중</div>;
  }

  const isLoggedIn = Boolean(accessToken && user);

  return (
    <>
    
      <GlobalStyle />
      <Layout>
        <div>Main-Dashboard</div>
      </Layout>


      {isLoggedIn ? (
        // <MainRouter />  // 로그인이 된 경우
        <>로그인이 된 경우</>
      ) : (
        // <AuthRouter />  // 로그인 필요
        <>
          로그인 필요
          <Link to="/login">로그인</Link>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            OAuth2 소셜 로그인 콜백
            <Route path="/oauth2/callback" element={<OAuth2CallbackPage />} />
          </Routes>
        </>
      )}

    </>
  );
}
