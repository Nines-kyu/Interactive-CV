import { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import App from "../../App";

// Each page is its own chunk, so a visitor only downloads the pages they open.
// Leaflet and its CSS ship with the Location chunk only.
const Home = lazy(() => import("../../Pages/Home/Home"));
const About = lazy(() => import("../../Pages/About/About"));
const TechAndTools = lazy(() => import("../../Pages/ToolsAndTech/ToolsAndTech"));
const NetSuite = lazy(() => import("../../Pages/NetSuite/NetSuite"));
const Projects = lazy(() => import("../../Pages/Projects/Projects"));
const Location = lazy(() => import("../../Pages/Location/Location"));
const PageError = lazy(() => import("../PageError/PageError"));

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            { path: '/', element: <Home /> },
            { path: '/about', element: <About />},
            { path: '/techandtools', element: <TechAndTools />},
            { path: '/netsuite', element: <NetSuite />},
            { path: '/projects', element: <Projects />},
            { path: '/location', element: <Location/> },
            { path: '*', element: <PageError /> }
        ],
    },
]);
