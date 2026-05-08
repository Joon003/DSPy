import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

const Header = () => {
    const location = useLocation();
    const [isDarkMode, setIsDarkMode] = useState(() => {
        return localStorage.getItem("theme") === "dark";
    });

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    }, [isDarkMode]);

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
    };

    return (
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-lg overflow-hidden">
                            <img src="/logo.png" alt="DSPy Logo" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-semibold text-foreground text-sm">DSPy- Beyond Prompting</span>
                            <span className="text-[10px] text-muted-foreground hidden sm:block">Rule-Driven • Automatically Optimized</span>
                        </div>
                    </Link>
                </div>

                <nav className="hidden lg:flex items-center gap-6 text-sm">
                    <Link to="/" className={`${location.pathname === "/" ? "text-foreground font-bold" : "text-muted-foreground hover:text-foreground"} transition-colors`}>
                        Dashboard
                    </Link>
                    <Link to="/tasks" className={`${location.pathname === "/tasks" ? "text-foreground font-bold" : "text-muted-foreground hover:text-foreground"} transition-colors`}>
                        Tasks
                    </Link>
                    <Link to="/chatbot" className={`${location.pathname === "/chatbot" ? "text-foreground font-bold" : "text-muted-foreground hover:text-foreground"} transition-colors`}>
                        Chatbot
                    </Link>
                    <Link to="/about-us" className={`${location.pathname === "/about-us" ? "text-foreground font-bold" : "text-muted-foreground hover:text-foreground"} transition-colors ml-auto`}>
                        About Us
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleDarkMode}
                        className="h-8 w-8 rounded-full bg-muted flex items-center justify-center hover:bg-accent transition-colors"
                        aria-label="Toggle Dark Mode"
                    >
                        {isDarkMode ? "🌙" : "☀️"}
                    </button>
                    <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent border border-border">
                        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-xs text-muted-foreground">System Active</span>
                    </div>
                    <button className="h-8 w-8 rounded-full bg-muted flex items-center justify-center hover:bg-accent transition-colors">
                        <span className="text-xs font-medium text-muted-foreground">U</span>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;