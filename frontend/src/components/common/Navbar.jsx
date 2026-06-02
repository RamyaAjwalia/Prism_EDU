import React, { useState, useEffect } from "react";
import { Link, matchPath, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import { NavbarLinks } from "../../../data/navbar-links";
import studyNotionLogo from "../../assets/Logo/Logo-Full-Light.png";
import { fetchCourseCategories } from "../../services/operations/courseDetailsAPI";

import ProfileDropDown from "../core/Auth/ProfileDropDown";
import MobileProfileDropDown from "../core/Auth/MobileProfileDropDown";

import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FiSun, FiMoon } from "react-icons/fi";

const Navbar = ({ theme = "dark", onToggleTheme = () => {} }) => {
    const { token } = useSelector((state) => state.auth);
    const { user } = useSelector((state) => state.profile);
    const { totalItems } = useSelector((state) => state.cart);
    const location = useLocation();

    const [subLinks, setSubLinks] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchSublinks = async () => {
        try {
            setLoading(true);
            const res = await fetchCourseCategories();
            setSubLinks(res || []);
        } catch (error) {
            console.error("❌ Could not fetch the category list:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSublinks();
    }, []);

    // route highlighting
    const matchRoute = (route) => matchPath({ path: route }, location.pathname);

    // scroll behavior
    const [showNavbar, setShowNavbar] = useState("top");
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const controlNavbar = () => {
            if (window.scrollY > 200) {
                if (window.scrollY > lastScrollY) setShowNavbar("hide");
                else setShowNavbar("show");
            } else setShowNavbar("top");
            setLastScrollY(window.scrollY);
        };

        window.addEventListener("scroll", controlNavbar);
        return () => window.removeEventListener("scroll", controlNavbar);
    }, [lastScrollY]);

    return (
        <nav
            className={`z-[10] flex h-14 w-full items-center justify-center border-b-[1px] border-b-richblack-700 text-white translate-y-0 transition-all ${showNavbar}`}
        >
            <div className="flex w-11/12 max-w-maxContent items-center justify-between">
                {/* Logo */}
                <div 
                    onClick={() => {
                        if (token) {
                            navigate('/dashboard/my-profile');
                        } else {
                            navigate('/');
                        }
                    }}
                    className="cursor-pointer"
                >
                    <img
                        src={studyNotionLogo}
                        width={180}
                        height={48}
                        alt="StudyNotion Logo"
                        loading="lazy"
                        className="object-contain"
                    />
                </div>

                {/* Nav Links (Desktop) */}
                <ul className="hidden sm:flex gap-x-6 text-richblack-25">
                    {/* Dashboard Link - Only show when logged in */}
                    {token !== null && (
                        <li>
                            <Link to="/dashboard/my-profile">
                                <p
                                    className={`${location.pathname.startsWith("/dashboard")
                                            ? "bg-yellow-25 text-black"
                                            : "text-richblack-25"
                                        } rounded-xl p-1 px-3`}
                                >
                                    Dashboard
                                </p>
                            </Link>
                        </li>
                    )}
                    {NavbarLinks.filter(link => {
                        // Hide "About Us" and "Contact Us" when user is not logged in
                        if (token === null && (link.title === "About Us" || link.title === "Contact Us")) {
                            return false;
                        }
                        // Hide "About Us" when user is logged in
                        if (token !== null && link.title === "About Us") {
                            return false;
                        }
                        return true;
                    }).map((link, index) => (
                        <li key={index}>
                            {link.title === "Catalog" ? (
                                <div
                                    className={`group relative flex cursor-pointer items-center gap-1 ${matchRoute("/catalog/:catalogName")
                                            ? "bg-yellow-25 text-black rounded-xl p-1 px-3"
                                            : "text-richblack-25 rounded-xl p-1 px-3"
                                        }`}
                                >
                                    <p>{link.title}</p>
                                    <MdKeyboardArrowDown />
                                    {/* Dropdown menu */}
                                    <div
                                        className="invisible absolute left-[50%] top-[50%] z-[1000] flex w-[200px] translate-x-[-50%] translate-y-[3em]
                      flex-col rounded-lg bg-richblack-5 p-4 text-richblack-900 opacity-0 transition-all duration-150
                      group-hover:visible group-hover:translate-y-[1.65em] group-hover:opacity-100 lg:w-[300px]"
                                    >
                                        <div className="absolute left-[50%] top-0 z-[100] h-6 w-6 translate-x-[80%] translate-y-[-40%] rotate-45 select-none rounded bg-richblack-5"></div>

                                        {loading ? (
                                            <p className="text-center">Loading...</p>
                                        ) : subLinks?.length > 0 ? (
                                            subLinks.map((subLink, i) => {
                                                const name =
                                                    typeof subLink === "string"
                                                        ? subLink
                                                        : subLink?.name ||
                                                        subLink?.categoryName ||
                                                        "Unnamed";
                                                const slug = name
                                                    ? name.split(" ").join("-").toLowerCase()
                                                    : "unknown-category";

                                                return (
                                                    <Link
                                                        key={i}
                                                        to={`/catalog/${slug}`}
                                                        className="rounded-lg bg-transparent py-4 pl-4 hover:bg-richblack-50"
                                                    >
                                                        <p>{name}</p>
                                                    </Link>
                                                );
                                            })
                                        ) : (
                                            <p className="text-center">No Courses Found</p>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <Link to={link?.path}>
                                    <p
                                        className={`${matchRoute(link?.path)
                                                ? "bg-yellow-25 text-black"
                                                : "text-richblack-25"
                                            } rounded-xl p-1 px-3`}
                                    >
                                        {link.title}
                                    </p>
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>

                {/* Right Side (Buttons & Profile) */}
                <div className="flex gap-x-4 items-center">
                    <button
                        type="button"
                        onClick={onToggleTheme}
                        className="flex items-center justify-center rounded-full border border-richblack-700 bg-richblack-800 p-2 text-lg text-richblack-25 transition hover:scale-105 hover:bg-richblack-700"
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                    >
                        {theme === "dark" ? <FiSun /> : <FiMoon />}
                    </button>

                    {user && user?.accountType !== "Instructor" && (
                        <Link to="/dashboard/cart" className="relative">
                            <AiFillHeart className="text-[2.35rem] text-richblack-5 hover:bg-richblack-700 rounded-full p-2 duration-200" />
                            {totalItems > 0 && (
                                <span className="absolute -bottom-2 -right-2 grid h-5 w-5 place-items-center overflow-hidden rounded-full bg-richblack-600 text-center text-xs font-bold text-yellow-100">
                                    {totalItems}
                                </span>
                            )}
                        </Link>
                    )}

                    {/* Login & Signup */}
                    {token === null && (
                        <>
                            <Link to="/login">
                                <button
                                    className={`px-[12px] py-[8px] text-richblack-100 rounded-md ${matchRoute("/login")
                                            ? "border-[2.5px] border-yellow-50"
                                            : "border border-richblack-700 bg-richblack-800"
                                        }`}
                                >
                                    Log in
                                </button>
                            </Link>
                            <Link to="/signup">
                                <button
                                    className={`px-[12px] py-[8px] text-richblack-100 rounded-md ${matchRoute("/signup")
                                            ? "border-[2.5px] border-yellow-50"
                                            : "border border-richblack-700 bg-richblack-800"
                                        }`}
                                >
                                    Sign Up
                                </button>
                            </Link>
                        </>
                    )}

                    {/* Profile Dropdowns */}
                    {token !== null && <ProfileDropDown />}
                    {token !== null && <MobileProfileDropDown />}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
