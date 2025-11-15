import { useAuth } from "../context/AuthProvider";
import toast from "react-hot-toast";

function Logout() {
  const { authUser, setAuthUser } = useAuth();
  const hadleLogout = () => {
    try {
      // 상태(유저 정보) 초기화
      setAuthUser({
        ...authUser,
        user: null,
      });
      //   로컬 스토리지에서 유저 제거
      localStorage.removeItem("Users");
      toast.success("Logout successfully");
      setTimeout(() => {
        //   브라우저 페이지 새로고침(refresh) - 모든 상태(state) 초기화
        window.location.reload();
      }, 3000);
    } catch (error) {
      toast.error("Error: " + error);
      setTimeout(() => {}, 2000);
    }
  };
  return (
    <div>
      <button
        className="px-3 py-2 bg-red-500 text-white rounded-md cursor-pointer"
        onClick={hadleLogout}
      >
        Logout
      </button>
    </div>
  );
}

export default Logout;
