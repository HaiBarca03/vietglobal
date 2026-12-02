import { Link, useNavigate, useParams } from "react-router-dom";
import "./Navbar.css";
import { LogoutOutlined, RightOutlined, UserOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { Fragment, useEffect, useState } from "react";
import { Select, Spin } from "antd";
const { Option } = Select;
import logo from "../../assets/logo.png";
import { useTranslation } from "react-i18next";
import vietnamFlag from "../../assets/Flag_of_Vietnam.svg";
import ukFlag from "../../assets/Flag_of_the_United_Kingdom.png";
import {
  getAllCategory,
  getAllCategoryMenu,
} from "../../stores/Category/categoryApis";

const Navbar = () => {
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const isLoggedIn = storedUser && token;
  const categoryList = useSelector((state) => state.category.cateMenu || []);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { t, i18n } = useTranslation();

  const { lang } = useParams();

  useEffect(() => {
    if (storedUser?.isAdmin === true) {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  }, [storedUser]);

  useEffect(() => {
    dispatch(getAllCategoryMenu());
  }, [dispatch]);

  useEffect(() => {
    if (Array.isArray(categoryList)) {
      setLoading(false);
    }
  }, [categoryList]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsMobileMenuOpen(false);
    navigate(`/${lang}/`);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);

    if (!isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = "unset";
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 767 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        document.body.style.overflow = "unset";
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      document.body.style.overflow = "unset"; // Cleanup on unmount
    };
  }, [isMobileMenuOpen]);

  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(i18n.language || "en");

  const languages = [
    {
      code: "en",
      flag: ukFlag,
      name: "English",
      alt: "UK Flag",
    },
    {
      code: "vi",
      flag: vietnamFlag,
      name: "Tiếng Việt",
      alt: "Vietnam Flag",
    },
  ];

  const currentLanguage = languages.find((lang) => lang.code === currentLang);

  const handleLanguageChange = (langCode) => {
    i18n.changeLanguage(langCode);
    setCurrentLang(langCode);
    setIsOpen(false);

    const newPath = window.location.pathname.replace(
      /^\/(vi|en)/,
      `/${langCode}`,
    );
    navigate(newPath);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".language-dropdown")) {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <Spin size="large" />
      </div>
    );
  }
  const toggleSubmenu = (id) => {
    setActiveSubmenu((prev) => (prev === id ? null : id));
  };
  const services = [
    { slug: "all-services", label: "footer.services.all" },
    { slug: "trucking-delivery", label: "footer.services.trucking" },
    { slug: "customs-clearance", label: "footer.services.customs" },
    { slug: "air-freight", label: "footer.services.air" },
    { slug: "sea-freight", label: "footer.services.sea" },
    { slug: "store-operations", label: "footer.services.operations" },
  ];

  const aboutUsLinks = [
    { slug: "shipping-about-us", label: "footer.about.aboutUs" },
    { slug: "shipping-contact-us", label: "footer.about.contact" },
    { slug: "partners", label: "footer.about.partners" },
  ];
  return (
    <header className="navbar-header">
      <button
        className={`btn-menu ${isMobileMenuOpen ? "active" : ""}`}
        onClick={toggleMobileMenu}
        aria-label="Toggle mobile menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <Link
        className="logo-container-nav"
        to={`/${lang}/`}
        onClick={closeMobileMenu}
      >
        <img className="logo-web-my" src={logo} alt="VietGlobal Logo" />
        <h1 className="logo-text">VietGlobal</h1>
      </Link>

      <nav>
        <ul className={`nav-items ${isMobileMenuOpen ? "open" : ""}`}>
          {/* 1. Trang chủ (Shipping) */}
          <li>
            <Link
              className="nav-item"
              to={`/${lang}/`}
              onClick={closeMobileMenu}
            >
              {t("home")}
            </Link>
          </li>

          {/* 2. Dịch vụ (Dropdown) */}
          <li className="nav-item dropdown-container">
            <Link className="nav-item dropdown-trigger">{t("links.Services")}</Link>
            <ul className="dropdown-menu-category">
              {services.map((svc) => (
                <li key={svc.slug} className="dropdown-item-parent">
                  <Link
                    className="dropdown-link"
                    to={`/${lang}/service/${svc.slug}`}
                    onClick={closeMobileMenu}
                  >
                    {t(svc.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </li>

          {/* 3. Xuất nhập khẩu Trung - Việt */}
          <li>
            <Link
              className="nav-item"
              to={`/${lang}/logistics-china-viet`}
              onClick={closeMobileMenu}
            >
              {t("TV")}
            </Link>
          </li>

          {/* 4. Import - Export */}
          {/* <li>
            <Link
              className="nav-item"
              to={`/${lang}/import-export`}
              onClick={closeMobileMenu}
            >
              {t("import-export")}
            </Link>
          </li> */}

          {/* 5. Fulfillment */}
          <li>
            <Link
              className="nav-item"
              to={`/${lang}/fulfillment`}
              onClick={closeMobileMenu}
            >
              {t("fulfillment")}
            </Link>
          </li>

          {/* <li>
            <Link
              className="nav-item"
              to={`/${lang}/partners`}
              onClick={closeMobileMenu}
            >
              {t("Đối tác")}
            </Link>
          </li> */}

          {/* 5. Contact Us */}
          {/* <li>
            <Link
              className="nav-item"
              to={`/${lang}/shipping-contact-us`}
              onClick={closeMobileMenu}
            >
              {t("Liên hệ")}
            </Link>
          </li> */}
          {/* <li>
            <Link
              className="nav-item"
              to={`/${lang}/shipping-about-us`}
              onClick={closeMobileMenu}
            >
              {t("Về chúng tôi")}
            </Link>
          </li> */}
          <li className="nav-item dropdown-container">
            <Link
              className="nav-item dropdown-trigger"
            // to={`/${lang}/shipping-about-us`}
            // onClick={closeMobileMenu}
            >
              {t("aboutUs")}
            </Link>
            {/* <Link className="nav-item dropdown-trigger">{t("Dịch vụ")}</Link> */}
            <ul className="dropdown-menu-category">
              {aboutUsLinks.map((svc) => (
                <li key={svc.slug} className="dropdown-item-parent">
                  <Link
                    className="dropdown-link"
                    to={`/${lang}/${svc.slug}`}
                    onClick={closeMobileMenu}
                  >
                    {t(svc.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </nav>

      <div className="nav-right-section">
        {isLoggedIn ? (
          <div className="nav-signup">
            <p className="nav-signed-name">{storedUser.username}</p>
            <Link
              to="/"
              className="customer-profile-btn"
              onClick={closeMobileMenu}
            >
              <UserOutlined style={{ fontSize: "20px", color: "#000" }} />
            </Link>
            <LogoutOutlined
              onClick={handleLogout}
              style={{
                fontSize: "20px",
                color: "#000",
                paddingLeft: "10px",
                cursor: "pointer",
              }}
            />

            <div className="language-switcher">
              <div
                className="language-dropdown"
                style={{ position: "relative", display: "inline-block" }}
              >
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="dropdown-toggle"
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "8px 12px",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    transition: "background-color 0.2s",
                  }}
                >
                  <img
                    src={currentLanguage?.flag}
                    alt={currentLanguage?.alt}
                    style={{
                      width: "24px",
                      height: "16px",
                      objectFit: "cover",
                      borderRadius: "2px",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "12px",
                      color: "#000",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  >
                    ▼
                  </span>
                </button>

                {isOpen && (
                  <div
                    className="dropdown-menu"
                    style={{
                      position: "absolute",
                      top: "100%",
                      right: 0,
                      color: "#000",
                      backgroundColor: "white",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                      zIndex: 1000,
                      minWidth: "150px",
                      overflow: "hidden",
                    }}
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className="dropdown-item"
                        style={{
                          width: "100%",
                          padding: "8px 12px",
                          border: "none",
                          background:
                            currentLang === lang.code ? "#f0f0f0" : "white",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "14px",
                          transition: "background-color 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          if (currentLang !== lang.code) {
                            e.target.style.backgroundColor = "#f8f8f8";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (currentLang !== lang.code) {
                            e.target.style.backgroundColor = "white";
                          }
                        }}
                      >
                        <img
                          src={lang.flag}
                          alt={lang.alt}
                          style={{
                            width: "20px",
                            height: "14px",
                            objectFit: "cover",
                            borderRadius: "2px",
                          }}
                        />
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="location-and-sign">
            <div>
              <Link to="/signup" onClick={closeMobileMenu}>
                <button className="btn-auth btn-signup">{t("signup")}</button>
              </Link>
              <Link to="/login" onClick={closeMobileMenu}>
                <button className="btn-auth btn-login">{t("signin")}</button>
              </Link>
            </div>

            <div className="language-switcher">
              <div
                className="language-dropdown"
                style={{ position: "relative", display: "inline-block" }}
              >
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="dropdown-toggle"
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: "8px 12px",
                    borderRadius: "4px",
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    transition: "background-color 0.2s",
                  }}
                >
                  <img
                    src={currentLanguage?.flag}
                    alt={currentLanguage?.alt}
                    style={{
                      width: "24px",
                      height: "16px",
                      objectFit: "cover",
                      borderRadius: "2px",
                    }}
                  />
                  <span
                    style={{
                      fontSize: "12px",
                      color: "#000",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  >
                    ▼
                  </span>
                </button>

                {isOpen && (
                  <div
                    className="dropdown-menu"
                    style={{
                      position: "absolute",
                      top: "100%",
                      right: 0,
                      color: "#000",
                      backgroundColor: "white",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                      zIndex: 1000,
                      minWidth: "150px",
                      overflow: "hidden",
                    }}
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className="dropdown-item"
                        style={{
                          width: "100%",
                          padding: "8px 12px",
                          border: "none",
                          background:
                            currentLang === lang.code ? "#f0f0f0" : "white",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "14px",
                          transition: "background-color 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          if (currentLang !== lang.code) {
                            e.target.style.backgroundColor = "#f8f8f8";
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (currentLang !== lang.code) {
                            e.target.style.backgroundColor = "white";
                          }
                        }}
                      >
                        <img
                          src={lang.flag}
                          alt={lang.alt}
                          style={{
                            width: "20px",
                            height: "14px",
                            objectFit: "cover",
                            borderRadius: "2px",
                          }}
                        />
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {isMobileMenuOpen && (
        <div
          className="mobile-menu-overlay"
          onClick={closeMobileMenu}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            zIndex: 999,
            display: "block",
          }}
        />
      )}
    </header>
  );
};

export default Navbar;
