// File: Header.tsx
import { useEffect, useRef, useState, type FC } from "react";
import { FaBell, FaPhone } from "react-icons/fa";
import { IoFolderOpen } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "../../store";
import { getMeThunk } from "../../store/user-store";

interface HeaderProps {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  onLogout: () => void;
}

const Header: FC<HeaderProps> = ({
  isSidebarOpen,
  toggleSidebar,
  onLogout,
}) => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const firstItemRef = useRef<HTMLButtonElement | null>(null);
  const navigate = useNavigate();
  const { currentUser } = useSelector((state: RootState) => state.user);

  // Close when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Close on Escape, and allow keyboard toggle with Enter/Space on avatar (handled by button naturally)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenDropdown(false);
    };
    if (openDropdown) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [openDropdown]);

  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(getMeThunk());
  }, [dispatch]);

  // Focus first menu item when opening
  useEffect(() => {
    if (openDropdown) {
      // next tick so the element exists
      setTimeout(() => firstItemRef.current?.focus(), 0);
    }
  }, [openDropdown]);

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 border-b border-gray-200 bg-white px-4 py-2.5 dark:border-gray-700 dark:bg-gray-800">
      <div className="flex items-center justify-between">
        {/* Logo và Menu Toggle */}
        <div className="flex items-center justify-start">
          <button
            type="button"
            className="cursor-pointer rounded-md p-2 hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={toggleSidebar}
            aria-controls="sidebar"
            aria-expanded={isSidebarOpen}
            aria-label="Toggle sidebar"
          >
            <IoFolderOpen />
          </button>

          <a href="#" className="flex items-center space-x-2 md:pl-2">
            <span className="self-center text-xl font-semibold whitespace-nowrap dark:text-white">
              Simple KYC
            </span>
          </a>
        </div>

        {/* Menu User bên phải */}
        <div className="flex items-center lg:order-2">
          <button
            type="button"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label="Notifications"
          >
            <FaBell />
          </button>
          <button
            type="button"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
            aria-label="Contact"
          >
            <FaPhone />
          </button>

          <div className="relative" ref={dropdownRef}>
            {/* Avatar button */}
            <button
              type="button"
              onClick={() => setOpenDropdown((v) => !v)} // fixed: use openDropdown
              className="mx-3 flex rounded-full bg-gray-800 text-sm focus:ring-4 focus:ring-gray-300 focus:outline-none"
              aria-haspopup="menu"
              aria-expanded={openDropdown}
              aria-controls="profile-dropdown"
              aria-label="Open profile menu"
            >
              <img
                className="h-8 w-8 rounded-full"
                src={
                  currentUser?.image ??
                  "https://flowbite.s3.amazonaws.com/blocks/marketing-ui/avatars/jese-leos.png"
                }
                alt="user photo"
              />
            </button>

            {/* Dropdown */}
            {openDropdown && (
              <div
                id="profile-dropdown"
                role="menu"
                aria-orientation="vertical"
                className="absolute right-0 z-50 mt-2 w-48 origin-top-right rounded-lg bg-white shadow-lg ring-1 ring-gray-200 dark:bg-gray-800 dark:ring-gray-700"
              >
                <div className="border-b px-4 py-2 dark:border-gray-700">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Emily Stone
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    emily@example.com
                  </p>
                </div>

                <ul className="py-1 text-sm text-gray-700 dark:text-gray-200">
                  <li>
                    <button
                      ref={firstItemRef}
                      role="menuitem"
                      className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => {
                        setOpenDropdown(false);
                        // handle profile click
                        console.log("Go to profile");
                      }}
                    >
                      Profile
                    </button>
                  </li>
                  <li>
                    <button
                      role="menuitem"
                      className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700"
                      onClick={() => {
                        setOpenDropdown(false);
                        // handle settings click
                        console.log("Go to settings");
                      }}
                    >
                      Settings
                    </button>
                  </li>
                </ul>

                <div className="border-t dark:border-gray-700">
                  <button
                    className="w-full px-4 py-2 text-left font-medium text-red-600 hover:bg-gray-100 dark:hover:bg-gray-700"
                    onClick={() => {
                      setOpenDropdown(false);
                      onLogout();
                      navigate("/login");
                    }}
                    role="menuitem"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
