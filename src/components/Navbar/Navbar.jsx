import { useEffect, useRef, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";
import { FiChevronDown } from "react-icons/fi";
import styles from "./Navbar.module.css";

const NAV_GROUPS = [
  {
    key: "announcement",
    label: "Announcement",
    items: [
      { to: "/announcement", label: "All Announcements" },
      { to: "/callForPaper", label: "Call for Papers" },
      { to: "/author-guidelines", label: "Author Guidelines" },
      { to: "/important-dates", label: "Important Dates" },
    ],
  },
  {
    key: "committee",
    label: "Organizing Committee",
    items: [
      { to: "/organizing-committee", label: "Organizing Committee" },
      { to: "/technical-committee", label: "Technical Program Committee" },
      { to: "/local-organizing-comittee", label: "Local Organizing Committee" },
    ],
  },
  {
    key: "program",
    label: "Program / Registration",
    items: [
      { to: "/registration", label: "Registration" },
      { to: "/speakers", label: "Keynotes & Session Chairs" },
    ],
  },
  {
    key: "archive",
    label: "Archive",
    items: [
      { to: "/archive", label: "Conference Archive" },
      { to: "/PerCAA-2026", label: "PerCAA-2025" },
      { to: "/PerCAA-2024", label: "PerCAA-2024" },
      { to: "/PerCAA-2020", label: "PerCAA-2020" },
    ],
  },
  {
    key: "info",
    label: "Information",
    items: [
      { to: "/information", label: "Information Hub" },
      { to: "/venue", label: "Venue" },
      { to: "/local-attractions", label: "Local Attractions" },
    ],
  },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);
  const toggleButtonRef = useRef(null);
  const { pathname } = useLocation();

  const closeAll = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  useEffect(() => {
    closeAll();
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
    return undefined;
  }, [mobileOpen]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      const clickedNav = navRef.current && navRef.current.contains(e.target);
      const clickedToggle =
        toggleButtonRef.current && toggleButtonRef.current.contains(e.target);
      if (!clickedNav && !clickedToggle) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        closeAll();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleDropdown = (key) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <div className={styles.mobileBar}>
        <Link to="/" className={styles.mobileBrand} onClick={closeAll}>
          PerCAA 2027
        </Link>
        <button
          ref={toggleButtonRef}
          type="button"
          className={styles.toggleButton}
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <IoMdClose /> : <GiHamburgerMenu />}
        </button>
      </div>

      {mobileOpen && (
        <div
          className={styles.backdrop}
          onClick={closeAll}
          aria-hidden="true"
        />
      )}

      <nav
        ref={navRef}
        id="mainav"
        aria-label="Primary navigation"
        className={`${styles.navbar} ${mobileOpen ? styles.toggleActive : ""}`}
      >
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <NavLink
              to="/"
              end
              onClick={closeAll}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.activeLink : ""}`
              }
            >
              Home
            </NavLink>
          </li>

          {NAV_GROUPS.map((group) => {
            const isOpen = openDropdown === group.key;
            const isGroupActive = group.items.some((item) => item.to === pathname);
            return (
              <li
                key={group.key}
                className={`${styles.navItem} ${styles.hasDropdown} ${
                  isOpen ? styles.dropdownOpen : ""
                }`}
              >
                <button
                  type="button"
                  className={`${styles.dropdownTrigger} ${
                    isGroupActive ? styles.activeLink : ""
                  }`}
                  aria-expanded={isOpen}
                  onClick={() => toggleDropdown(group.key)}
                >
                  <span>{group.label}</span>
                  <FiChevronDown
                    className={`${styles.chevron} ${
                      isOpen ? styles.chevronRotated : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <ul className={styles.dropdownMenu}>
                  {group.items.map((item) => (
                    <li key={item.to} className={styles.dropdownItem}>
                      <NavLink
                        to={item.to}
                        onClick={closeAll}
                        className={({ isActive }) =>
                          `${styles.dropdownLink} ${
                            isActive ? styles.dropdownLinkActive : ""
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}

          <li className={styles.navItem}>
            <NavLink
              to="/publication"
              onClick={closeAll}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.activeLink : ""}`
              }
            >
              Publication
            </NavLink>
          </li>
          <li className={styles.navItem}>
            <NavLink
              to="/contact"
              onClick={closeAll}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.activeLink : ""}`
              }
            >
              Contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
