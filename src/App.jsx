import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Home from "./components/Home/Home";
import ManagePlaylist from "./components/ManagePlaylist/ManagePlaylist";
import NotFound from "./components/NotFound/NotFound";
import LayOut from "./components/LayOut/LayOut";
import ActivateDevices, { StripeGate } from "./components/ActivateDevices/ActivateDevices";
import SwitchMac from "./components/SwitchMac/SwitchMac";
import ParentPin from "./components/ParentPin/ParentPin";
import AccountDetails from "./components/AccountDetails/AccountDetails";
import AddPlayList from "./components/AddPlayList/AddPlayList";
import EditPlaylist from "./components/EditPlaylist/EditPlaylist";
import ManagePlaylistRouting from "./components/ManagePlaylistRouting/ManagePlaylistRouting";
import TermsCondition from "./components/TermsCondition/TermsCondition.jsx";
import PrivacyPolicy from "./components/PrivacyPolicy/PrivacyPolicy.jsx";
import LoginPage from "./components/LoginPage/LoginPage.jsx";
import Setup from "./components/Setup/Setup.jsx";
import ProtectedRoutes from "./components/ProtectedRoutes/ProtectedRoutes.jsx";
import LegalPage from "./components/site/LegalPage.jsx";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";

/** Optional legal pages edited in the admin dashboard. */
function PolicyPage({ page, titleKey }) {
  const { langValue: t } = useLanguage();
  return <LegalPage page={page} title={t[titleKey]} />;
}

const guard = (element) => <ProtectedRoutes>{element}</ProtectedRoutes>;

// Created once: re-creating the router on every render remounted the page.
const router = createBrowserRouter([
  {
    path: "/",
    element: <LayOut />,
    children: [
      { index: true, element: <Home /> },
      { path: "login", element: <LoginPage /> },
      {
        path: "manageplaylist",
        element: guard(<ManagePlaylistRouting />),
        children: [
          { index: true, element: guard(<ManagePlaylist />) },
          { path: "addplaylist", element: guard(<AddPlayList />) },
          { path: "editplaylist/:id", element: guard(<EditPlaylist />) },
          { path: "activatedevices", element: guard(<StripeGate><ActivateDevices /></StripeGate>) },
          { path: "switchmac", element: guard(<SwitchMac />) },
          { path: "parentpin", element: guard(<ParentPin />) },
          { path: "accountdetails", element: guard(<AccountDetails />) },
        ],
      },
      // Phone page opened from the QR code on the TV (single-use token).
      { path: "setup", element: <Setup /> },
      { path: "termsCondition", element: <TermsCondition /> },
      { path: "terms", element: <TermsCondition /> },
      { path: "privacyPolicy", element: <PrivacyPolicy /> },
      { path: "cookies", element: <PolicyPage page="Cookie_Policy" titleKey="footerCookies" /> },
      { path: "refundPolicy", element: <PolicyPage page="Refund_Policy" titleKey="footerRefund" /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

function App() {
  return (
    <LanguageProvider>
      <RouterProvider router={router} />
      <ToastContainer position="top-right" theme="dark" newestOnTop limit={3} />
    </LanguageProvider>
  );
}

export default App;
