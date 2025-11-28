export const router = {
    navigate: (path) => {
        window.history.pushState({}, "", path);
        window.dispatchEvent(new Event("popstate"));
    },

    getParams: () => {
        const searchParams = new URLSearchParams(window.location.search);
        const params = {};
        for (const [key, value] of searchParams) {
            params[key] = value;
        }
        return params;
    }
};
