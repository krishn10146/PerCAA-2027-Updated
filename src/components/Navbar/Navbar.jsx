import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdClose } from "react-icons/io";
import { FiChevronDown } from "react-icons/fi";
import styles from "./Navbar.module.css";

const NAV_GROUPS = [
  {
    key: "announcement",
    label: "Announcement",
    items: [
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
      { to: "/PerCAA-2026", label: "PerCAA-2025" },
      { to: "/PerCAA-2024", label: "PerCAA-2024" },
      { to: "/PerCAA-2020", label: "PerCAA-2020" },
    ],
  },
  {
    key: "info",
    label: "Information",
    items: [
      { to: "/venue", label: "Venue" },
      { to: "/local-attractions", label: "Local Attractions" },
    ],
  },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const closeAll = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  const toggleDropdown = (key) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <>
      <button
        type="button"
        className={styles.toggleButton}
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={mobileOpen}
      >
        {mobileOpen ? <IoMdClose /> : <GiHamburgerMenu />}
      </button>

      {mobileOpen && (
        <div
          className={styles.backdrop}
          onClick={closeAll}
          aria-hidden="true"
        />
      )}

      <nav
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
            return (
              <li
                key={group.key}
                className={`${styles.navItem} ${styles.hasDropdown} ${
                  isOpen ? styles.dropdownOpen : ""
                }`}
              >
                <button
                  type="button"
                  className={styles.dropdownTrigger}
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
                      <Link
                        to={item.to}
                        onClick={closeAll}
                        className={styles.dropdownLink}
                      >
                        {item.label}
                      </Link>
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
