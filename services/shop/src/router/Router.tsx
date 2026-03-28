import { App } from "@/components/App/App";
import { createBrowserRouter } from "react-router-dom";
import { Shop } from "@/pages/shop";
// import Shop  from "@/pages/shop/Shop";
import { Suspense } from "react";
import { UserCard } from "@packages/shared/src/components/UserCard";

const routes = [
    {
        path: "/shop",
        element: <App />,
        children: [
            {
                path: '/shop/main',
                element: (
                    <Suspense fallback={<div>Shop loading...</div>}>
                        <Shop />
                    </Suspense>
                ),
            },
            {
                path: '/shop/second',
                element: (
                    <Suspense fallback={<div>Shop loading...</div>}>
                        <div style={{ color: 'red' }}>
                            <h1>second page</h1>
                            <UserCard username={'FROM SHOP'} />
                        </div>
                    </Suspense>
                ),
            },
        ]
    }
];

export const router = createBrowserRouter(routes);

export default routes;