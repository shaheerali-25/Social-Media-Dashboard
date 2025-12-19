import { Link, useLocation } from "react-router-dom";
import { Home, Hash, User, Bell, LogOut, Moon, Sun, MessageCircle, Users, BarChart3, Video } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../features/authSlice";
import { toggleTheme } from "../features/themeSlice";
import { useTranslation } from "react-i18next";
import classNames from "classnames";
import Avatar from "./Avatar";
import LanguageSwitcher from "./LanguageSwitcher";

const Sidebar = () => {
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const { mode } = useSelector((state) => state.theme);
  const { user } = useSelector((state) => state.auth);
  const { t } = useTranslation();

  const navItems = [
    { name: t("common.home"), icon: Home, path: "/" },
    { name: "Live", icon: Video, path: "/live" },
    { name: "Communities", icon: Users, path: "/communities" },
    { name: "Messages", icon: MessageCircle, path: "/messages" },
    { name: "Analytics", icon: BarChart3, path: "/analytics" },
    { name: t("common.notifications"), icon: Bell, path: "/notifications" },
    {
      name: t("common.profile"),
      icon: User,
      path: `/profile/${user?.username}`,
    },
  ];

  const handleLogout = () => {
    dispatch(logoutUser());
  };

  return (
    <div className="h-full flex flex-col surface-panel">
      {/* Logo Section */}
      <div className="p-6 lg:flex items-center justify-between hidden">
        <h1 className="text-2xl font-black bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent tracking-tighter">
          Unity
        </h1>
        <button
          onClick={() => dispatch(toggleTheme())}
          className="p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-white/5 transition-all active:scale-95"
          aria-label="Toggle theme"
        >
          {mode === "dark" ? (
            <Sun size={20} className="text-yellow-400" />
          ) : (
            <Moon size={20} className="text-gray-700" />
          )}
        </button>
      </div>

      {/* Mobile/Small Logo icon */}
      <div className="p-4 lg:hidden flex items-center justify-center">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
          <span className="text-white font-black text-xl">U</span>
        </div>
      </div>

      <nav className="flex-1 px-3 mt-2 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={classNames(
                "flex items-center gap-4 px-4 py-3.5 transition-all duration-300 rounded-full group relative",
                {
                  "text-black dark:text-white": isActive,
                  "text-gray-500 hover:text-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5": !isActive,
                }
              )}
            >
              <item.icon
                size={26}
                strokeWidth={isActive ? 2.5 : 2}
                className={classNames("transition-all duration-300 shrink-0", {
                  "scale-110": isActive,
                  "group-hover:scale-110": !isActive
                })}
              />
              <span
                className={classNames("hidden lg:block text-lg transition-all", {
                  "font-[900]": isActive,
                  "font-medium": !isActive,
                })}
              >
                {item.name}
              </span>
              {isActive && (
                <div className="absolute left-0 w-1 h-6 bg-violet-600 rounded-r-full hidden lg:block" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* User & Logout Section */}
      <div className="p-4 mt-auto space-y-2">
        <Link
          to={`/profile/${user?.username}`}
          className="flex items-center gap-3 p-2 lg:p-3 rounded-2xl hover:bg-gray-100 dark:hover:bg-white/5 transition-all group overflow-hidden"
        >
          <Avatar
            src={user?.avatar}
            name={user?.name}
            size="md"
            className="group-hover:scale-105 transition-transform shrink-0 shadow-sm"
          />
          <div className="flex-col hidden lg:flex min-w-0">
            <span className="font-black text-gray-900 dark:text-white text-[15px] truncate leading-tight">
              {user?.name}
            </span>
            <span className="text-gray-500 text-[13px] truncate">@{user?.username}</span>
          </div>
        </Link>

        <div className="flex items-center gap-1">
          <button
            onClick={handleLogout}
            className="flex-1 flex items-center gap-3 p-3 rounded-2xl hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 dark:text-red-400 transition-all justify-center lg:justify-start group"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold text-sm hidden lg:block">
              {t("common.logout")}
            </span>
          </button>

          <div className="hidden lg:block">
            <LanguageSwitcher />
          </div>
        </div>

        {/* Small screen theme toggle */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="lg:hidden flex items-center justify-center w-full p-3 rounded-2xl hover:bg-gray-100 dark:hover:bg-white/5 transition-all"
        >
          {mode === "dark" ? (
            <Sun size={20} className="text-yellow-400" />
          ) : (
            <Moon size={20} className="text-gray-700" />
          )}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
