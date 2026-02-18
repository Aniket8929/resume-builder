import { Link } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";
import { useState, useEffect } from "react";

function Header() {
    const [dark, setDark] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        if (dark) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [dark]);

    return (
        <header className="sticky top-0 py-2 z-50 backdrop-blur-lg bg-white/70 dark:bg-black/70 border-b border-gray-200 dark:border-gray-800 transition-all">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    <Link to="/" >
                        {
                            dark ? <h4 className="text-white font-bold text-3xl">resume.</h4> : <img src="https://ai-resume-builder-sai.vercel.app/logo.svg" className="w-32 " alt="logo" />

                        }
                    </Link>

                    <nav className="hidden md:flex items-center gap-8 font-medium">
                        <Link to="/ats-analyzer" className="nav-item">
                            ATS Analyzer
                        </Link>
                        <Link to="/cover-letter" className="nav-item">
                            Cover Letter
                        </Link>
                        <Link to="/" className="nav-item">
                            Features
                        </Link>
                        <Link to="/profile" className="nav-item">
                            Profile
                        </Link>
                    </nav>

                    <div className="flex items-center gap-3">
                        <button className="hidden sm:flex items-center gap-2 border border-gray-300 dark:border-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-all">
                            <FaGoogle size={14} />
                            Sign in
                        </button>

                        <button
                            onClick={() => setDark(!dark)}
                            className="p-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                        >
                            {dark ? <FiSun size={18} /> : <FiMoon size={18} />}
                        </button>

                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="md:hidden p-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                        >
                            {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                        </button>
                    </div>
                </div>
            </div>

            {mobileOpen && (
                <div className="md:hidden bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 px-6 py-4 space-y-4 animate-fadeIn">
                    <Link to="/ats-analyzer" className="block mobile-link">
                        ATS Analyzer
                    </Link>
                    <Link to="/cover-letter" className="block mobile-link">
                        Cover Letter
                    </Link>
                    <Link to="/" className="block mobile-link">
                        Features
                    </Link>
                    <Link to="/profile" className="block mobile-link">
                        Profile
                    </Link>

                    <button className="w-full flex items-center justify-center gap-2 border border-gray-300 dark:border-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                        <FaGoogle size={14} />
                        Sign in with Google
                    </button>
                </div>
            )}
        </header>
    );
}

export default Header;
