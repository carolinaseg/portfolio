import { useNavigate, useLocation } from "react-router-dom";

type GoToOptions = {
  replace?: boolean;
};

export function useNavigation() {
  const navigate = useNavigate();
  const location = useLocation();

  // 🔹 GO TO
  const goTo = (path: string, options?: GoToOptions) => {
    navigate(path, { replace: options?.replace ?? false });
  };

  // 🔹 REPLACE (sin historial)
  const replace = (path: string) => {
    navigate(path, { replace: true });
  };

  // 🔹 SAFE BACK
  const goBack = (fallback: string = "/") => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(fallback);
    }
  };

  // 🔹 GUARD (control de acceso o lógica previa)
  const guard = (
    condition: boolean,
    onFail: () => void,
    onSuccess: () => void
  ) => {
    if (condition) {
      onSuccess();
    } else {
      onFail();
    }
  };

  return {
    goTo,
    replace,
    goBack,
    guard,
    currentPath: location.pathname,
  };
}