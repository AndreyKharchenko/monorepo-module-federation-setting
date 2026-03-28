import { App } from "@/components/App/App";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { LazyAbout } from "@/pages/about/About.lazy";
import { Suspense } from "react";
// import About from "@/pages/about/About";

const routes = [
    {
        path: "/admin",
        element: <App />,
        children: [
            {
                path: '/admin/about',
                element: (
                    <Suspense fallback={<div>About loading...</div>}>
                        <LazyAbout />
                    </Suspense>
                ),
                // element: <About />,
            },
        ]
    }
];

export const router = createBrowserRouter(routes);

export default routes;