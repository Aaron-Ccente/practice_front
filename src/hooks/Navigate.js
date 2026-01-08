import { useNavigate, useLocation } from "react-router-dom";

export const useAppNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navigateWithState = (route, state) => {
    navigate(route, { state });
  };

  const navigateTo = (route) => {
    navigate(route);
  };

  const navigateBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return {
    navigateWithState,
    navigateTo,
    navigateBack,
    currentPath: location.pathname
  };
};



