import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { ListVideo, LogOut, Menu, PlayCircle, Repeat, ShieldCheck, UserRound, X } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

const ITEMS = [
  { to: "", end: true, icon: ListVideo, key: "ManagePlaylistTitle" },
  { to: "activatedevices", icon: PlayCircle, key: "ActivateDeviceOne" },
  { to: "switchmac", icon: Repeat, key: "SwitchMac" },
  { to: "parentpin", icon: ShieldCheck, key: "ParentPin" },
  { to: "accountdetails", icon: UserRound, key: "AccountDetails" },
];

/** Customer portal layout: device menu + the selected page. */
function ManagePlaylistRouting() {
  const { langValue: t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const mac = localStorage.getItem("macAddress");

  useEffect(() => setMenuOpen(false), [location.pathname]);

  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("macAddress");
    navigate("/login", { replace: true });
  };

  const current = ITEMS.find((i) => (i.to ? location.pathname.endsWith(`/${i.to}`) : /\/manageplaylist\/?$/.test(location.pathname)));

  return (
    <div className="relative min-h-[80vh] pb-16 pt-24 lg:pt-28">
      <div className="bg-ambient pointer-events-none absolute inset-x-0 top-0 h-72 opacity-60" aria-hidden="true" />
      <div className="container-site relative grid gap-6 lg:grid-cols-[260px_1fr] lg:gap-8">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-3">
            <div className="flex items-center justify-between gap-2 px-2 py-2 lg:block">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-subtle">{t.AccountDetails}</p>
                {mac && <p className="truncate font-mono text-sm text-fg" dir="ltr">{mac}</p>}
              </div>
              <button
                type="button"
                className="btn-ghost btn-sm lg:hidden"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
                aria-controls="portal-menu"
              >
                {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
                <span className="max-w-[10rem] truncate">{current ? t[current.key] : t.navMenu}</span>
              </button>
            </div>
            <nav id="portal-menu" className={`${menuOpen ? "block" : "hidden"} mt-2 border-t border-line pt-2 lg:block`} aria-label={t.ManagePlaylistTitle}>
              <ul className="space-y-1">
                {ITEMS.map((item) => (
                  <li key={item.key}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors ${
                          isActive ? "bg-electric/10 text-fg ring-1 ring-inset ring-electric/30" : "text-muted hover:bg-surface-2 hover:text-fg"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <item.icon size={18} className={isActive ? "text-electric" : ""} aria-hidden="true" />
                          {t[item.key]}
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
                <li className="border-t border-line pt-1">
                  <button type="button" onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-danger hover:bg-danger/10">
                    <LogOut size={18} className="rtl:-scale-x-100" aria-hidden="true" />
                    {t.Logout}
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </aside>
        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default ManagePlaylistRouting;
