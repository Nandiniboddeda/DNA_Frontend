import { useNavigate } from "react-router-dom";

export const useAppNavigate = () => {
  const navigate = useNavigate();

  return (to, options = {}) => {
    navigate(to, { replace: true, ...options });
  };
};