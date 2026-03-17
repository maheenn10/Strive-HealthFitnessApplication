import { useNavigate, useLocation } from "react-router-dom";
import { TabArr } from "./navConfigMobile";

export function useTransitionNavigate() {
    const navigate = useNavigate();
    const location = useLocation();

    return (route) => {
        if (!document.startViewTransition) {
            navigate(route);
            return;
        }

        const routes = TabArr.map(tab => tab.route);
        const currentIndex = routes.indexOf(location.pathname);
        const nextIndex = routes.indexOf(route);
        const direction = nextIndex > currentIndex ? "forward" : "backward";

        document.documentElement.dataset.direction = direction;

        document.startViewTransition(() => navigate(route));
    };
}

export default useTransitionNavigate;