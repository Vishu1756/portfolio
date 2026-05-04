module.exports = [
"[project]/OneDrive/Desktop/Applications/portfolio/components/CustomCursor.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CustomCursor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module 'framer-motion'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
"use client";
;
;
;
function CustomCursor() {
    const [mousePos, setMousePos] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    const [isHovering, setIsHovering] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isClicking, setIsClicking] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const updateMousePos = (e)=>{
            setMousePos({
                x: e.clientX,
                y: e.clientY
            });
        };
        const handleMouseOver = (e)=>{
            const target = e.target;
            if (target.tagName === "A" || target.tagName === "BUTTON" || target.closest("a") || target.closest("button") || target.dataset.cursor === "hover") {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };
        const handleMouseDown = ()=>setIsClicking(true);
        const handleMouseUp = ()=>setIsClicking(false);
        window.addEventListener("mousemove", updateMousePos);
        window.addEventListener("mouseover", handleMouseOver);
        window.addEventListener("mousedown", handleMouseDown);
        window.addEventListener("mouseup", handleMouseUp);
        return ()=>{
            window.removeEventListener("mousemove", updateMousePos);
            window.removeEventListener("mouseover", handleMouseOver);
            window.removeEventListener("mousedown", handleMouseDown);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                className: "fixed top-0 left-0 z-[9998] pointer-events-none mix-blend-difference",
                animate: {
                    x: mousePos.x - 6,
                    y: mousePos.y - 6,
                    scale: isClicking ? 0.5 : 1
                },
                transition: {
                    type: "spring",
                    stiffness: 800,
                    damping: 40,
                    mass: 0.1
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-3 h-3 bg-white rounded-full"
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/CustomCursor.tsx",
                    lineNumber: 59,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/CustomCursor.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                className: "fixed top-0 left-0 z-[9997] pointer-events-none",
                animate: {
                    x: mousePos.x - 20,
                    y: mousePos.y - 20,
                    scale: isHovering ? 2 : isClicking ? 0.8 : 1,
                    opacity: isHovering ? 0.5 : 0.3
                },
                transition: {
                    type: "spring",
                    stiffness: 200,
                    damping: 25,
                    mass: 0.5
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-10 h-10 border border-accent rounded-full"
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/CustomCursor.tsx",
                    lineNumber: 73,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/CustomCursor.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module 'framer-motion'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
"use client";
;
;
;
const navLinks = [
    {
        href: "#about",
        label: "About"
    },
    {
        href: "#projects",
        label: "Projects"
    },
    {
        href: "#skills",
        label: "Skills"
    },
    {
        href: "#experience",
        label: "Experience"
    },
    {
        href: "#contact",
        label: "Contact"
    }
];
function Navbar() {
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [menuOpen, setMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const handleScroll = ()=>setScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return ()=>window.removeEventListener("scroll", handleScroll);
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.nav, {
                initial: {
                    y: -100,
                    opacity: 0
                },
                animate: {
                    y: 0,
                    opacity: 1
                },
                transition: {
                    duration: 0.8,
                    ease: [
                        0.22,
                        1,
                        0.36,
                        1
                    ]
                },
                className: `fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex items-center justify-between transition-all duration-500 ${scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border" : ""}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "#",
                        className: "font-display font-bold text-xl tracking-tight",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-accent",
                                children: "AC"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                                lineNumber: 38,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-foreground/30 mx-1",
                                children: "/"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                                lineNumber: 39,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-foreground/70 text-sm font-mono",
                                children: "dev"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "hidden md:flex items-center gap-8",
                        children: navLinks.map((link, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.li, {
                                initial: {
                                    opacity: 0,
                                    y: -10
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: 0.1 * i + 0.3
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: link.href,
                                    className: "font-mono text-xs text-muted hover:text-accent transition-colors duration-200 tracking-wider uppercase",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-accent/60 mr-1"
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                                            lineNumber: 56,
                                            columnNumber: 17
                                        }, this),
                                        link.label
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                                    lineNumber: 52,
                                    columnNumber: 15
                                }, this)
                            }, link.href, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                                lineNumber: 46,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.a, {
                        href: "/Fresher_Cv.pdf",
                        target: "_blank",
                        initial: {
                            opacity: 0
                        },
                        animate: {
                            opacity: 1
                        },
                        transition: {
                            delay: 0.7
                        },
                        className: "hidden md:inline-flex items-center gap-2 border border-accent text-accent font-mono text-xs px-4 py-2 hover:bg-accent hover:text-background transition-all duration-200 tracking-wider",
                        children: "Resume ↗"
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                        lineNumber: 64,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "md:hidden flex flex-col gap-1.5 z-50",
                        onClick: ()=>setMenuOpen(!menuOpen),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.span, {
                                animate: menuOpen ? {
                                    rotate: 45,
                                    y: 8
                                } : {
                                    rotate: 0,
                                    y: 0
                                },
                                className: "block w-6 h-0.5 bg-foreground"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.span, {
                                animate: menuOpen ? {
                                    opacity: 0
                                } : {
                                    opacity: 1
                                },
                                className: "block w-6 h-0.5 bg-foreground"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                                lineNumber: 87,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.span, {
                                animate: menuOpen ? {
                                    rotate: -45,
                                    y: -8
                                } : {
                                    rotate: 0,
                                    y: 0
                                },
                                className: "block w-6 h-0.5 bg-foreground"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                                lineNumber: 91,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AnimatePresence, {
                children: menuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                    initial: {
                        opacity: 0,
                        x: "100%"
                    },
                    animate: {
                        opacity: 1,
                        x: 0
                    },
                    exit: {
                        opacity: 0,
                        x: "100%"
                    },
                    transition: {
                        type: "spring",
                        stiffness: 300,
                        damping: 30
                    },
                    className: "fixed inset-0 z-40 bg-background flex flex-col items-center justify-center gap-8",
                    children: navLinks.map((link, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.a, {
                            href: link.href,
                            initial: {
                                opacity: 0,
                                x: 50
                            },
                            animate: {
                                opacity: 1,
                                x: 0
                            },
                            transition: {
                                delay: 0.1 * i
                            },
                            onClick: ()=>setMenuOpen(false),
                            className: "font-display text-4xl font-bold hover:text-accent transition-colors",
                            children: link.label
                        }, link.href, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                            lineNumber: 109,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                    lineNumber: 101,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx",
                lineNumber: 99,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Hero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module 'framer-motion'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
// ----------------      hero section first  ---------------------
// "use client";
// import { useEffect, useRef } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";
// const roles = ["Full Stack Developer", "UI/UX Enthusiast", "Open Source Contributor", "Problem Solver"];
// export default function Hero() {
//   const ref = useRef<HTMLDivElement>(null);
//   const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
//   const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
//   const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
//   const container = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.1, delayChildren: 0.3 },
//     },
//   };
//   const item = {
//     hidden: { y: 60, opacity: 0 },
//     show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
//   };
//   return (
//     <section
//       id="home"
//       ref={ref}
//       className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 md:px-12"
//     >
//       {/* Background grid */}
//       <div
//         className="absolute inset-0 opacity-[0.03]"
//         style={{
//           backgroundImage: `linear-gradient(#efefef 1px, transparent 1px), linear-gradient(90deg, #efefef 1px, transparent 1px)`,
//           backgroundSize: "60px 60px",
//         }}
//       />
//       {/* Glow */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
//       <motion.div
//         style={{ y, opacity }}
//         className="relative z-10 max-w-6xl mx-auto w-full pt-24"
//       >
//         <motion.div variants={container} initial="hidden" animate="show">
//           {/* Greeting */}
//           <motion.div variants={item} className="flex items-center gap-3 mb-6">
//             <span className="font-mono text-accent text-sm tracking-wider">  </span>
//             <span className="font-mono text-muted text-sm tracking-widest uppercase">Hello, World</span>
//             <div className="h-px flex-1 max-w-[60px] bg-border" />
//           </motion.div>
//           {/* Name */}
//           <motion.h1
//             variants={item}
//             className="font-display font-extrabold leading-none tracking-tight mb-4"
//             style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
//           >
//             <span className="block text-foreground">Vishal</span>
//             <span className="block gradient-text">Kumar.</span>
//           </motion.h1>
//           {/* Role */}
//           <motion.div variants={item} className="flex flex-wrap gap-2 mb-8">
//             {roles.map((role) => (
//               <span
//                 key={role}
//                 className="font-mono text-xs text-muted border border-border px-3 py-1.5 hover:border-accent hover:text-accent transition-all duration-200"
//               >
//                 {role}
//               </span>
//             ))}
//           </motion.div>
//           {/* Bio */}
//           <motion.p
//             variants={item}
//             className="font-body text-muted text-lg max-w-xl leading-relaxed mb-12"
//           >
//             I craft exceptional digital experiences through clean code and thoughtful design. 
//             Currently building scalable web applications at{" "}
//             <span className="text-accent font-medium">@TechCorp</span>.
//           </motion.p>
//           {/* CTAs */}
//           <motion.div variants={item} className="flex flex-wrap gap-4 mb-16">
//             <a
//               href="#projects"
//               className="group inline-flex items-center gap-2 bg-accent text-background font-mono text-sm font-bold px-6 py-3 hover:bg-accent-dim transition-all duration-200"
//             >
//               View My Work
//               <motion.span
//                 animate={{ x: [0, 4, 0] }}
//                 transition={{ repeat: Infinity, duration: 1.5 }}
//               >
//                 →
//               </motion.span>
//             </a>
//             <a
//               href="#contact"
//               className="inline-flex items-center gap-2 border border-border text-foreground font-mono text-sm px-6 py-3 hover:border-accent hover:text-accent transition-all duration-200"
//             >
//               Get in Touch
//             </a>
//           </motion.div>
//           {/* Stats */}
//           <motion.div variants={item} className="flex flex-wrap gap-8 border-t border-border pt-8">
//             {[
//               { value: "5+", label: "Years Experience" },
//               { value: "50+", label: "Projects Shipped" },
//               { value: "20k+", label: "GitHub Stars" },
//               { value: "10+", label: "Open Source Libs" },
//             ].map((stat) => (
//               <div key={stat.label}>
//                 <div className="font-display font-bold text-2xl text-accent">{stat.value}</div>
//                 <div className="font-mono text-xs text-muted tracking-wider uppercase mt-1">{stat.label}</div>
//               </div>
//             ))}
//           </motion.div>
//         </motion.div>
//       </motion.div>
//       {/* Scroll indicator */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 2 }}
//         className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
//       >
//         <span className="font-mono text-xs text-muted tracking-widest uppercase">Scroll</span>
//         <motion.div
//           animate={{ y: [0, 8, 0] }}
//           transition={{ repeat: Infinity, duration: 1.5 }}
//           className="w-px h-12 bg-gradient-to-b from-accent to-transparent"
//         />
//       </motion.div>
//     </section>
//   );
// }
// ----------------      hero section second  ---------------------
// "use client";
// import React, { useEffect, useRef } from "react";
// import { motion, useScroll, useTransform, Variants } from "framer-motion";
// // --- Types & Constants ---
// const roles: string[] = [
//   "Full Stack Developer",
//   "UI/UX Enthusiast",
//   "Open Source Contributor",
//   "Problem Solver"
// ];
// const stats = [
//   { value: "5+", label: "Years Experience" },
//   { value: "50+", label: "Projects Shipped" },
//   { value: "20k+", label: "GitHub Stars" },
//   { value: "10+", label: "Open Source Libs" },
// ];
// // --- Animation Variants ---
// const containerVariants: Variants = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: { staggerChildren: 0.15, delayChildren: 0.3 },
//   },
// };
// const itemVariants: Variants = {
//   hidden: { y: 40, opacity: 0 },
//   show: { 
//     y: 0, 
//     opacity: 1, 
//     transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
//   },
// };
// export default function Hero() {
//   const ref = useRef<HTMLDivElement>(null);
//   // Parallax and Fade on scroll
//   const { scrollYProgress } = useScroll({ 
//     target: ref, 
//     offset: ["start start", "end start"] 
//   });
//   const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
//   const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
//   return (
//     <section
//       id="home"
//       ref={ref}
//       className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a] text-white px-6 md:px-12"
//     >
//       {/* Background Decorative Grid */}
//       <div
//         className="absolute inset-0 opacity-[0.15] pointer-events-none"
//         style={{
//           backgroundImage: `linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)`,
//           backgroundSize: "50px 50px",
//         }}
//       />
//       {/* Radial Glow Effect */}
//       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
//       <motion.div
//         style={{ y, opacity }}
//         className="relative z-10 max-w-6xl mx-auto w-full pt-12"
//       >
//         <motion.div 
//           variants={containerVariants} 
//           initial="hidden" 
//           animate="show"
//         >
//           {/* Top Label */}
//           <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
//             <span className="font-mono text-blue-400 text-sm tracking-widest uppercase">
//               Hello, World
//             </span>
//             <div className="h-[1px] w-12 bg-gray-700" />
//           </motion.div>
//           {/* Headline */}
//           <motion.h1
//             variants={itemVariants}
//             className="font-bold leading-[0.9] tracking-tighter mb-6"
//             style={{ fontSize: "clamp(4rem, 12vw, 8.5rem)" }}
//           >
//             <span className="block text-white">Vishal</span>
//             <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
//               Kumar.
//             </span>
//           </motion.h1>
//           {/* Roles Tags */}
//           <motion.div variants={itemVariants} className="flex flex-wrap gap-2 mb-10">
//             {roles.map((role) => (
//               <span
//                 key={role}
//                 className="font-mono text-[10px] md:text-xs text-gray-400 border border-gray-800 px-3 py-1.5 hover:border-blue-400 hover:text-blue-400 transition-colors duration-300 rounded-full"
//               >
//                 {role}
//               </span>
//             ))}
//           </motion.div>
//           {/* Short Bio */}
//           <motion.p
//             variants={itemVariants}
//             className="text-gray-400 text-lg md:text-xl max-w-2xl leading-relaxed mb-12"
//           >
//             I craft exceptional digital experiences through clean code and thoughtful design. 
//             Currently building scalable web applications at{" "}
//             <span className="text-blue-400 font-medium font-mono">@TechCorp</span>.
//           </motion.p>
//           {/* Action Buttons */}
//           <motion.div variants={itemVariants} className="flex flex-wrap gap-5 mb-20">
//             <a
//               href="#projects"
//               className="group flex items-center gap-2 bg-white text-black font-mono text-sm font-bold px-8 py-4 hover:bg-blue-400 hover:text-white transition-all duration-300 rounded-sm"
//             >
//               VIEW MY WORK
//               <motion.span
//                 animate={{ x: [0, 5, 0] }}
//                 transition={{ repeat: Infinity, duration: 1.5 }}
//               >
//                 →
//               </motion.span>
//             </a>
//             <a
//               href="#contact"
//               className="flex items-center gap-2 border border-gray-700 text-white font-mono text-sm px-8 py-4 hover:border-blue-400 hover:text-blue-400 transition-all duration-300 rounded-sm"
//             >
//               GET IN TOUCH
//             </a>
//           </motion.div>
//           {/* Metrics / Stats */}
//           <motion.div 
//             variants={itemVariants} 
//             className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-800/50 pt-10"
//           >
//             {stats.map((stat) => (
//               <div key={stat.label} className="group">
//                 <div className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors">
//                   {stat.value}
//                 </div>
//                 <div className="font-mono text-[10px] text-gray-500 tracking-widest uppercase mt-1">
//                   {stat.label}
//                 </div>
//               </div>
//             ))}
//           </motion.div>
//         </motion.div>
//       </motion.div>
//       {/* Scroll Indicator */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ delay: 2.5 }}
//         className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
//       >
//         <span className="font-mono text-[10px] text-gray-500 tracking-[0.3em] uppercase rotate-90 mb-8">
//           Scroll
//         </span>
//         <motion.div
//           animate={{ y: [0, 12, 0] }}
//           transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
//           className="w-[1px] h-16 bg-gradient-to-b from-blue-400 to-transparent"
//         />
//       </motion.div>
//     </section>
//   );
// }
// ----------------      hero section third  ---------------------
// "use client";
// import React, { useRef } from "react";
// import { motion, useScroll, useTransform, Variants } from "framer-motion";
// const roles: string[] = [
//   "Full Stack Developer",
//   "UI/UX Enthusiast",
//   "Open Source Contributor",
//   "Problem Solver",
// ];
// const containerVariants: Variants = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: { staggerChildren: 0.1, delayChildren: 0.2 },
//   },
// };
// const itemVariants: Variants = {
//   hidden: { y: 30, opacity: 0 },
//   show: {
//     y: 0,
//     opacity: 1,
//     transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
//   },
// };
// export default function Hero() {
//   const ref = useRef<HTMLDivElement>(null);
//   const { scrollYProgress } = useScroll({
//     target: ref,
//     offset: ["start start", "end start"],
//   });
//   const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
//   const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
//   return (
//     <section
//       id="home"
//       ref={ref}
//       className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505] text-white px-6 md:px-12"
//     >
//       {/* Background Decor */}
//       <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
//       <div
//         className="absolute inset-0 opacity-[0.08]"
//         style={{
//           backgroundImage: `radial-gradient(circle at 2px 2px, #444 1px, transparent 0)`,
//           backgroundSize: "40px 40px",
//         }}
//       />
//       <motion.div style={{ y, opacity }} className="relative z-10 max-w-5xl mx-auto w-full">
//         <motion.div variants={containerVariants} initial="hidden" animate="show">
//           {/* Status Label */}
//           <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
//             <span className="font-mono text-[10px] text-blue-500 tracking-[0.5em] uppercase border-l-2 border-blue-500 pl-3">
//               Available for Hire
//             </span>
//           </motion.div>
//           {/* Name Section */}
//           <motion.div variants={itemVariants} className="relative group mb-10">
//             <h1
//               className="font-black leading-[1.1] tracking-tight"
//               style={{ fontSize: "clamp(2.5rem, 8vw, 5.5rem)" }}
//             >
//               <span className="relative inline-block text-white transition-all duration-500 group-hover:tracking-wider">
//                 Vishal
//                 <span className="absolute -bottom-2 left-0 w-0 h-[3px] bg-blue-500 transition-all duration-500 group-hover:w-full" />
//               </span>
//               <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 via-white to-gray-500 italic font-serif opacity-90">
//                 Kumar.
//               </span>
//             </h1>
//           </motion.div>
//           {/* Roles */}
//           <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-12">
//             {roles.map((role) => (
//               <span
//                 key={role}
//                 className="font-mono text-[10px] text-gray-300 bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 hover:bg-blue-500/10 hover:border-blue-500/50 transition-all duration-300 rounded-lg"
//               >
//                 {role}
//               </span>
//             ))}
//           </motion.div>
//           {/* Actions */}
//           <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
//             <a
//               href="#projects"
//               className="relative overflow-hidden group px-8 py-4 bg-white text-black font-bold tracking-tighter"
//             >
//               <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
//                 EXPLORE WORK
//               </span>
//               <div className="absolute inset-0 w-0 bg-blue-600 transition-all duration-300 ease-out group-hover:w-full" />
//             </a>
//             <div className="flex gap-6">
//               {["Github", "LinkedIn", "Twitter"].map((social) => (
//                 <a
//                   key={social}
//                   href="#"
//                   className="text-xs font-mono text-gray-500 hover:text-blue-400 transition-colors flex items-center gap-1"
//                 >
//                   <span className="text-[8px]">●</span> {social}
//                 </a>
//               ))}
//             </div>
//           </motion.div>
//         </motion.div>
//       </motion.div>
//       {/* Side Decorative Text */}
//       <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4">
//         <div className="w-[1px] h-20 bg-gray-800" />
//         <span
//           className="text-[10px] font-mono text-gray-600 uppercase tracking-[0.3em]"
//           style={{ writingMode: "vertical-rl" }}
//         >
//           Portfolio 2026
//         </span>
//         <div className="w-[1px] h-20 bg-gray-800" />
//       </div>
//     </section>
//   );
// }
"use client";
;
;
;
const roles = [
    "Full Stack Developer",
    "UI/UX Enthusiast",
    "Open Source Contributor",
    "Problem Solver"
];
const containerVariants = {
    hidden: {
        opacity: 0
    },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};
const itemVariants = {
    hidden: {
        y: 30,
        opacity: 0
    },
    show: {
        y: 0,
        opacity: 1,
        transition: {
            duration: 0.8,
            ease: [
                0.16,
                1,
                0.3,
                1
            ]
        }
    }
};
function Hero() {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: [
            "start start",
            "end start"
        ]
    });
    const y = useTransform(scrollYProgress, [
        0,
        1
    ], [
        "0%",
        "20%"
    ]);
    const opacity = useTransform(scrollYProgress, [
        0,
        0.5
    ], [
        1,
        0
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "home",
        ref: ref,
        // Changed bg-[#050505] to a deep navy bg-[#020617]
        className: "relative min-h-screen flex items-center justify-center overflow-hidden bg-[#020617] text-white px-6 md:px-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                lineNumber: 535,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(30,58,138,0.2),transparent_70%)]"
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                lineNumber: 538,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 opacity-[0.1]",
                style: {
                    backgroundImage: `radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)`,
                    backgroundSize: "40px 40px"
                }
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                lineNumber: 541,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                style: {
                    y,
                    opacity
                },
                className: "relative z-10 max-w-5xl mx-auto w-full",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                    variants: containerVariants,
                    initial: "hidden",
                    animate: "show",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                            variants: itemVariants,
                            className: "flex items-center gap-4 mb-8",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[10px] text-blue-400 tracking-[0.5em] uppercase border-l-2 border-blue-600 pl-3",
                                children: "Available for Hire"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                                lineNumber: 554,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                            lineNumber: 553,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                            variants: itemVariants,
                            className: "relative group mb-10",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "font-black leading-[1.1] tracking-tight",
                                style: {
                                    fontSize: "clamp(2.5rem, 8vw, 5.5rem)"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "relative inline-block text-white transition-all duration-500 group-hover:tracking-wider",
                                        children: [
                                            "Vishal",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "absolute -bottom-2 left-0 w-0 h-[3px] bg-blue-400 transition-all duration-500 group-hover:w-full"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                                                lineNumber: 567,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                                        lineNumber: 565,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                                        lineNumber: 569,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-blue-50 to-indigo-300 italic font-serif opacity-90",
                                        children: "Kumar."
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                                        lineNumber: 571,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                                lineNumber: 561,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                            lineNumber: 560,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                            variants: itemVariants,
                            className: "flex flex-wrap gap-3 mb-12",
                            children: roles.map((role)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[10px] text-blue-100 bg-blue-500/5 backdrop-blur-md border border-blue-500/20 px-4 py-2 hover:bg-blue-500/20 hover:border-blue-400/50 transition-all duration-300 rounded-lg",
                                    children: role
                                }, role, false, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                                    lineNumber: 580,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                            lineNumber: 578,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                            variants: itemVariants,
                            className: "flex flex-col sm:flex-row items-start sm:items-center gap-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "#projects",
                                    className: "relative overflow-hidden group px-8 py-4 bg-white text-[#020617] font-bold tracking-tighter",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "relative z-10 transition-colors duration-300 group-hover:text-white",
                                            children: "EXPLORE WORK"
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                                            lineNumber: 595,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 w-0 bg-blue-600 transition-all duration-300 ease-out group-hover:w-full"
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                                            lineNumber: 598,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                                    lineNumber: 591,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-6",
                                    children: [
                                        {
                                            name: "Github",
                                            link: "https://github.com/vishu1756"
                                        },
                                        {
                                            name: "LinkedIn",
                                            link: "https://www.linkedin.com/in/vishal-kumar-781128233/"
                                        },
                                        {
                                            name: "Teligram",
                                            link: "https://web.telegram.org/k/#@Viss_hhhhh"
                                        }
                                    ].map((social)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: social.link,
                                            target: "_blank",
                                            className: "text-xs font-mono text-blue-300/60 hover:text-blue-400 transition-colors flex items-center gap-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[8px]",
                                                    children: "●"
                                                }, void 0, false, {
                                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                                                    lineNumber: 612,
                                                    columnNumber: 19
                                                }, this),
                                                " ",
                                                social.name
                                            ]
                                        }, social.name, true, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                                            lineNumber: 605,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                                    lineNumber: 601,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                            lineNumber: 590,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                    lineNumber: 550,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                lineNumber: 549,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex flex-col items-center gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-[1px] h-20 bg-blue-900/50"
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                        lineNumber: 622,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-[10px] font-mono text-blue-800 uppercase tracking-[0.3em]",
                        style: {
                            writingMode: "vertical-rl"
                        },
                        children: "Portfolio 2026"
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                        lineNumber: 623,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-[1px] h-20 bg-blue-900/50"
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                        lineNumber: 629,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
                lineNumber: 621,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx",
        lineNumber: 528,
        columnNumber: 5
    }, this);
}
}),
"[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>About
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module 'framer-motion'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
// "use client";
// import { useRef } from "react";
// import { motion, useInView } from "framer-motion";
// export default function About() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-100px" });
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     show: {
//       opacity: 1,
//       transition: { staggerChildren: 0.15 },
//     },
//   };
//   const itemVariants = {
//     hidden: { opacity: 0, y: 40 },
//     show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
//   };
//   return (
//     <section id="about" className="py-28 px-6 md:px-12 max-w-6xl mx-auto">
//       <motion.div
//         ref={ref}
//         variants={containerVariants}
//         initial="hidden"
//         animate={inView ? "show" : "hidden"}
//       >
//         {/* Section header */}
//         <motion.div variants={itemVariants} className="flex items-center gap-4 mb-16">
//           <span className="font-mono text-accent text-sm">  </span>
//           <h2 className="font-display font-bold text-4xl md:text-5xl">About Me</h2>
//           <div className="h-px flex-1 max-w-[120px] bg-border" />
//         </motion.div>
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
//           {/* Text */}
//           <div className="space-y-6">
//             {[
//               "I'm a full-stack developer with a passion for building products that live at the intersection of design and engineering. I believe great software isn't just functional — it's a craft.",
//               "With 5+ years of experience, I've worked across the entire stack — from pixel-perfect UIs to distributed backend systems. I care deeply about performance, accessibility, and developer experience.",
//               "When I'm not coding, you'll find me contributing to open source projects, writing technical articles, or exploring the mountains with my camera.",
//             ].map((text, i) => (
//               <motion.p
//                 key={i}
//                 variants={itemVariants}
//                 className="text-muted leading-relaxed"
//               >
//                 {text}
//               </motion.p>
//             ))}
//             <motion.div variants={itemVariants} className="pt-4">
//               <p className="font-mono text-sm text-foreground/60 mb-4 tracking-wider uppercase">
//                 Currently working with:
//               </p>
//               <div className="grid grid-cols-2 gap-2">
//                 {[
//                   "TypeScript",
//                   "Next.js",
//                   "Node.js",
//                   "PostgreSQL",
//                   "React Native",
//                   "Docker / K8s",
//                 ].map((tech) => (
//                   <div key={tech} className="flex items-center gap-2 font-mono text-sm text-muted">
//                     <span className="text-accent">▸</span>
//                     {tech}
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           </div>
//           {/* Profile image / card */}
//           <motion.div variants={itemVariants} className="relative">
//             {/* Decorative frame */}
//             <div className="relative w-full max-w-sm mx-auto">
//               <div className="absolute inset-0 border border-accent translate-x-4 translate-y-4 z-0" />
//               <div className="relative z-10 bg-surface border border-border overflow-hidden aspect-[3/4]">
//                 {/* Placeholder avatar */}
//                 <div className="absolute inset-0 bg-gradient-to-br from-surface to-background flex items-center justify-center">
//                   <div className="text-center p-8">
//                     <div className="w-32 h-32 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-4">
//                       <span className="font-display font-bold text-5xl text-accent">AC</span>
//                     </div>
//                     <div className="font-mono text-xs text-muted tracking-widest uppercase">Full Stack Developer</div>
//                   </div>
//                 </div>
//                 {/* Overlay lines */}
//                 <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-transparent">
//                   <div className="font-display font-bold text-xl">Alex Chen</div>
//                   <div className="font-mono text-xs text-accent tracking-wider">@alexchen_dev</div>
//                 </div>
//               </div>
//               {/* Floating badge */}
//               <motion.div
//                 animate={{ y: [0, -6, 0] }}
//                 transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
//                 className="absolute -bottom-4 -right-4 bg-accent text-background font-mono text-xs font-bold px-4 py-2 z-20"
//               >
//                 Available for hire
//               </motion.div>
//             </div>
//           </motion.div>
//         </div>
//       </motion.div>
//     </section>
//   );
// }
"use client";
;
;
;
function About() {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inView = useInView(ref, {
        once: true,
        margin: "-100px"
    });
    const containerVariants = {
        hidden: {
            opacity: 0
        },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };
    const itemVariants = {
        hidden: {
            opacity: 0,
            y: 30
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: [
                    0.22,
                    1,
                    0.36,
                    1
                ]
            }
        }
    };
    const techStack = [
        "TypeScript",
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "React Native",
        "Tailwind CSS"
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "about",
        className: "relative py-32 px-6 md:px-12 bg-[#020617] overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                lineNumber: 154,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none"
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                lineNumber: 155,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                ref: ref,
                variants: containerVariants,
                initial: "hidden",
                animate: inView ? "show" : "hidden",
                className: "max-w-6xl mx-auto relative z-10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                        variants: itemVariants,
                        className: "flex items-center gap-6 mb-20",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "font-black text-4xl md:text-6xl text-white tracking-tighter uppercase",
                                children: [
                                    "About ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-blue-500 italic font-serif lowercase",
                                        children: "me"
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                        lineNumber: 167,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                lineNumber: 166,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-[1px] flex-1 bg-gradient-to-r from-blue-500/30 via-blue-500/10 to-transparent"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                lineNumber: 169,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[10px] text-blue-400 tracking-[0.3em] uppercase hidden md:block",
                                children: "01 / Profile"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                lineNumber: 170,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                        lineNumber: 165,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 lg:grid-cols-12 gap-16 items-start",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-7 space-y-8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.p, {
                                        variants: itemVariants,
                                        className: "text-blue-50/90 text-lg md:text-xl leading-relaxed font-light",
                                        children: [
                                            "I'm a ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-white font-medium underline decoration-blue-500/50 underline-offset-8",
                                                children: "Full-Stack Developer"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                                lineNumber: 183,
                                                columnNumber: 26
                                            }, this),
                                            " based in India. I specialize in crafting high-performance digital solutions where clean architecture meets intuitive user experience."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                        lineNumber: 179,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.p, {
                                        variants: itemVariants,
                                        className: "text-blue-200/50 leading-relaxed text-base",
                                        children: "With over 5 years of experience, I’ve navigated the complexities of modern web development, focusing on scalability and speed. I believe in writing code that is as elegant as the interfaces it powers."
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                        lineNumber: 188,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                                        variants: itemVariants,
                                        className: "pt-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "font-mono text-[10px] text-blue-400 mb-6 tracking-[0.2em] uppercase font-bold",
                                                children: "Technical Stack"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                                lineNumber: 199,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
                                                children: techStack.map((tech)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "group flex items-center gap-3 p-3 rounded-md border border-blue-500/10 bg-blue-900/20 backdrop-blur-sm hover:bg-blue-500/10 hover:border-blue-400/40 transition-all duration-300",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-blue-500 text-[10px] group-hover:scale-125 transition-transform",
                                                                children: "■"
                                                            }, void 0, false, {
                                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                                                lineNumber: 208,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-mono text-xs text-blue-100/70 group-hover:text-white transition-colors",
                                                                children: tech
                                                            }, void 0, false, {
                                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                                                lineNumber: 209,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, tech, true, {
                                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                                        lineNumber: 204,
                                                        columnNumber: 19
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                                lineNumber: 202,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                        lineNumber: 198,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                lineNumber: 178,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                                variants: itemVariants,
                                className: "lg:col-span-5 relative group lg:mt-4",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative w-full max-w-[340px] mx-auto lg:ml-auto",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 border border-blue-500/20 translate-x-4 translate-y-4 transition-all duration-500 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:border-blue-400/50"
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                            lineNumber: 226,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative z-10 aspect-[4/5] bg-slate-900 border border-blue-500/20 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent z-10"
                                                }, void 0, false, {
                                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                                    lineNumber: 232,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-serif italic text-[12rem] text-white",
                                                        children: "VK"
                                                    }, void 0, false, {
                                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                                        lineNumber: 236,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                                    lineNumber: 235,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute bottom-0 left-0 right-0 p-6 z-20 bg-gradient-to-t from-[#020617] via-[#020617]/80 to-transparent",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "font-mono text-[9px] text-blue-400 tracking-[0.4em] uppercase mb-1",
                                                            children: "Creative Dev"
                                                        }, void 0, false, {
                                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                                            lineNumber: 241,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                            className: "font-bold text-xl text-white tracking-tight group-hover:text-blue-400 transition-colors",
                                                            children: "Vishal Kumar"
                                                        }, void 0, false, {
                                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                                            lineNumber: 244,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                                    lineNumber: 240,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                            lineNumber: 229,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                                            animate: {
                                                y: [
                                                    0,
                                                    -5,
                                                    0
                                                ]
                                            },
                                            transition: {
                                                repeat: Infinity,
                                                duration: 4,
                                                ease: "easeInOut"
                                            },
                                            className: "absolute -top-3 -right-3 bg-blue-600 text-white font-mono text-[9px] font-bold px-3 py-1.5 z-30 shadow-lg shadow-blue-900/40",
                                            children: "HIRE ME"
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                            lineNumber: 251,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                    lineNumber: 223,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                                lineNumber: 219,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                        lineNumber: 175,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
                lineNumber: 157,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx",
        lineNumber: 149,
        columnNumber: 5
    }, this);
}
}),
"[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Projects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module 'framer-motion'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/react-icons/fi/index.mjs [app-ssr] (ecmascript)");
// "use client";
// import { useRef, useState } from "react";
// import { motion, useInView, AnimatePresence } from "framer-motion";
// import { FiGithub, FiExternalLink } from "react-icons/fi";
// const projects = [
//   {
//     id: 1,
//     title: "NovaDash",
//     category: "Full Stack",
//     description:
//       "A real-time analytics dashboard for SaaS companies. Built with Next.js, Prisma, and WebSockets. Handles 1M+ events/day with sub-100ms latency.",
//     tech: ["Next.js", "TypeScript", "Prisma", "WebSocket", "PostgreSQL"],
//     github: "#",
//     live: "#",
//     featured: true,
//     year: "2024",
//     color: "#F5A623",
//   },
//   {
//     id: 2,
//     title: "Verse AI",
//     category: "AI / ML",
//     description:
//       "AI-powered writing assistant that helps developers write better documentation. Trained on 10k+ open-source projects using GPT-4 fine-tuning.",
//     tech: ["Python", "OpenAI", "React", "FastAPI", "Redis"],
//     github: "#",
//     live: "#",
//     featured: true,
//     year: "2024",
//     color: "#60a5fa",
//   },
//   {
//     id: 3,
//     title: "FlowState",
//     category: "Mobile",
//     description:
//       "Productivity app for developers with Pomodoro timer, task management, and GitHub integration. 50k+ downloads on App Store.",
//     tech: ["React Native", "Expo", "Zustand", "GitHub API"],
//     github: "#",
//     live: "#",
//     featured: true,
//     year: "2023",
//     color: "#34d399",
//   },
//   {
//     id: 4,
//     title: "OpenGraph Studio",
//     category: "Tool",
//     description:
//       "Visual editor for generating dynamic OpenGraph images. Used by 5,000+ developers worldwide.",
//     tech: ["Next.js", "Satori", "Canvas API", "Tailwind"],
//     github: "#",
//     live: "#",
//     featured: false,
//     year: "2023",
//     color: "#f472b6",
//   },
//   {
//     id: 5,
//     title: "Hono Auth",
//     category: "Open Source",
//     description:
//       "Authentication middleware for Hono.js with support for JWT, OAuth2, and API keys. 2k+ GitHub stars.",
//     tech: ["TypeScript", "Hono.js", "JWT", "OAuth2"],
//     github: "#",
//     live: "#",
//     featured: false,
//     year: "2023",
//     color: "#a78bfa",
//   },
//   {
//     id: 6,
//     title: "CSS Grid Visualizer",
//     category: "Tool",
//     description:
//       "Interactive visual tool for learning and debugging CSS Grid layouts in real-time.",
//     tech: ["React", "CSS Grid", "CodeMirror", "Vite"],
//     github: "#",
//     live: "#",
//     featured: false,
//     year: "2022",
//     color: "#fb923c",
//   },
// ];
// export default function Projects() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-100px" });
//   const [filter, setFilter] = useState("All");
//   const categories = ["All", "Full Stack", "AI / ML", "Mobile", "Tool", "Open Source"];
//   const filtered =
//     filter === "All" ? projects : projects.filter((p) => p.category === filter);
//   return (
//     <section id="projects" className="py-28 px-6 md:px-12 max-w-6xl mx-auto">
//       <motion.div
//         ref={ref}
//         initial={{ opacity: 0 }}
//         animate={inView ? { opacity: 1 } : {}}
//         transition={{ duration: 0.5 }}
//       >
//         {/* Section header */}
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//           className="flex items-center gap-4 mb-8"
//         >
//           <span className="font-mono text-accent text-sm">  </span>
//           <h2 className="font-display font-bold text-4xl md:text-5xl">Projects</h2>
//           <div className="h-px flex-1 max-w-[120px] bg-border" />
//         </motion.div>
//         {/* Filter tabs */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ delay: 0.2 }}
//           className="flex flex-wrap gap-2 mb-12"
//         >
//           {categories.map((cat) => (
//             <button
//               key={cat}
//               onClick={() => setFilter(cat)}
//               className={`font-mono text-xs px-4 py-2 border transition-all duration-200 tracking-wider ${
//                 filter === cat
//                   ? "border-accent bg-accent text-background"
//                   : "border-border text-muted hover:border-accent hover:text-accent"
//               }`}
//             >
//               {cat}
//             </button>
//           ))}
//         </motion.div>
//         {/* Featured projects */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
//           <AnimatePresence mode="popLayout">
//             {filtered
//               .filter((p) => p.featured)
//               .map((project, i) => (
//                 <motion.div
//                   key={project.id}
//                   layout
//                   initial={{ opacity: 0, scale: 0.9 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.9 }}
//                   transition={{ duration: 0.4, delay: i * 0.1 }}
//                   className="group relative bg-surface border border-border hover:border-accent/50 transition-all duration-300 p-7 overflow-hidden"
//                 >
//                   {/* Background accent */}
//                   <div
//                     className="absolute top-0 right-0 w-32 h-32 opacity-[0.04] blur-2xl rounded-full transition-all duration-500 group-hover:opacity-[0.08] group-hover:scale-150"
//                     style={{ background: project.color }}
//                   />
//                   <div className="relative z-10">
//                     <div className="flex items-start justify-between mb-4">
//                       <div>
//                         <span
//                           className="font-mono text-xs tracking-wider uppercase px-2 py-1 rounded-sm"
//                           style={{ color: project.color, background: `${project.color}15` }}
//                         >
//                           {project.category}
//                         </span>
//                         <span className="font-mono text-xs text-muted ml-3">{project.year}</span>
//                       </div>
//                       <div className="flex gap-3">
//                         <a href={project.github} className="text-muted hover:text-accent transition-colors">
//                           <FiGithub size={16} />
//                         </a>
//                         <a href={project.live} className="text-muted hover:text-accent transition-colors">
//                           <FiExternalLink size={16} />
//                         </a>
//                       </div>
//                     </div>
//                     <h3 className="font-display font-bold text-2xl mb-3 group-hover:text-accent transition-colors duration-200">
//                       {project.title}
//                     </h3>
//                     <p className="text-muted text-sm leading-relaxed mb-6">{project.description}</p>
//                     <div className="flex flex-wrap gap-2">
//                       {project.tech.map((t) => (
//                         <span key={t} className="font-mono text-xs text-muted">
//                           {t}
//                         </span>
//                       ))}
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//           </AnimatePresence>
//         </div>
//         {/* Other projects */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           <AnimatePresence mode="popLayout">
//             {filtered
//               .filter((p) => !p.featured)
//               .map((project, i) => (
//                 <motion.div
//                   key={project.id}
//                   layout
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: 20 }}
//                   transition={{ duration: 0.4, delay: i * 0.05 }}
//                   className="group bg-surface border border-border hover:border-accent/50 transition-all duration-300 p-5"
//                 >
//                   <div className="flex items-start justify-between mb-3">
//                     <span
//                       className="font-mono text-xs tracking-wider"
//                       style={{ color: project.color }}
//                     >
//                       {project.category}
//                     </span>
//                     <div className="flex gap-2">
//                       <a href={project.github} className="text-muted hover:text-accent transition-colors">
//                         <FiGithub size={14} />
//                       </a>
//                       <a href={project.live} className="text-muted hover:text-accent transition-colors">
//                         <FiExternalLink size={14} />
//                       </a>
//                     </div>
//                   </div>
//                   <h3 className="font-display font-bold text-lg mb-2 group-hover:text-accent transition-colors duration-200">
//                     {project.title}
//                   </h3>
//                   <p className="text-muted text-xs leading-relaxed">{project.description}</p>
//                 </motion.div>
//               ))}
//           </AnimatePresence>
//         </div>
//       </motion.div>
//     </section>
//   );
// }
"use client";
;
;
;
;
const projects = [
    {
        id: 1,
        title: "NovaDash",
        category: "Full Stack",
        description: "A real-time analytics dashboard for SaaS companies. Built with Next.js, Prisma, and WebSockets. Handles 1M+ events/day with sub-100ms latency.",
        tech: [
            "Next.js",
            "TypeScript",
            "Prisma",
            "WebSocket",
            "PostgreSQL"
        ],
        github: "#",
        live: "#",
        featured: true,
        year: "2024",
        color: "#60a5fa"
    },
    {
        id: 2,
        title: "Verse AI",
        category: "AI / ML",
        description: "AI-powered writing assistant that helps developers write better documentation. Trained on 10k+ open-source projects using GPT-4 fine-tuning.",
        tech: [
            "Python",
            "OpenAI",
            "React",
            "FastAPI",
            "Redis"
        ],
        github: "#",
        live: "#",
        featured: true,
        year: "2024",
        color: "#a78bfa"
    },
    {
        id: 3,
        title: "FlowState",
        category: "Mobile",
        description: "Productivity app for developers with Pomodoro timer, task management, and GitHub integration. 50k+ downloads on App Store.",
        tech: [
            "React Native",
            "Expo",
            "Zustand",
            "GitHub API"
        ],
        github: "#",
        live: "#",
        featured: true,
        year: "2023",
        color: "#34d399"
    },
    {
        id: 4,
        title: "OpenGraph Studio",
        category: "Tool",
        description: "Visual editor for generating dynamic OpenGraph images. Used by 5,000+ developers worldwide.",
        tech: [
            "Next.js",
            "Satori",
            "Canvas API",
            "Tailwind"
        ],
        github: "#",
        live: "#",
        featured: false,
        year: "2023",
        color: "#f472b6"
    },
    {
        id: 5,
        title: "Hono Auth",
        category: "Open Source",
        description: "Authentication middleware for Hono.js with support for JWT, OAuth2, and API keys. 2k+ GitHub stars.",
        tech: [
            "TypeScript",
            "Hono.js",
            "JWT",
            "OAuth2"
        ],
        github: "#",
        live: "#",
        featured: false,
        year: "2023",
        color: "#818cf8"
    },
    {
        id: 6,
        title: "CSS Grid Visualizer",
        category: "Tool",
        description: "Interactive visual tool for learning and debugging CSS Grid layouts in real-time.",
        tech: [
            "React",
            "CSS Grid",
            "CodeMirror",
            "Vite"
        ],
        github: "#",
        live: "#",
        featured: false,
        year: "2022",
        color: "#fb923c"
    }
];
function Projects() {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inView = useInView(ref, {
        once: true,
        margin: "-100px"
    });
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("All");
    const categories = [
        "All",
        "Full Stack",
        "AI / ML",
        "Mobile",
        "Tool",
        "Open Source"
    ];
    const filtered = filter === "All" ? projects : projects.filter((p)=>p.category === filter);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "projects",
        className: "bg-[#020617] py-28 px-6 md:px-12",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
            ref: ref,
            initial: {
                opacity: 0
            },
            animate: inView ? {
                opacity: 1
            } : {},
            transition: {
                duration: 0.5
            },
            className: "max-w-6xl mx-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                    initial: {
                        opacity: 0,
                        y: 40
                    },
                    animate: inView ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: 0.7,
                        ease: [
                            0.22,
                            1,
                            0.36,
                            1
                        ]
                    },
                    className: "flex items-center gap-6 mb-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "font-black text-4xl md:text-6xl text-white tracking-tighter uppercase",
                            children: [
                                "Work ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-blue-500 italic font-serif lowercase",
                                    children: "projects"
                                }, void 0, false, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                    lineNumber: 360,
                                    columnNumber: 18
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                            lineNumber: 359,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-[1px] flex-1 bg-gradient-to-r from-blue-500/30 to-transparent"
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                            lineNumber: 362,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-mono text-[10px] text-blue-400 tracking-[0.3em] uppercase hidden md:block",
                            children: "02 / work"
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                            lineNumber: 363,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                    lineNumber: 353,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: inView ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        delay: 0.2
                    },
                    className: "flex flex-wrap gap-3 mb-16",
                    children: categories.map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>setFilter(cat),
                            className: `font-mono text-[10px] px-6 py-2 border transition-all duration-300 tracking-[0.2em] uppercase rounded-full ${filter === cat ? "border-blue-500 bg-blue-500 text-white" : "border-blue-500/20 text-blue-100/40 hover:border-blue-500/50 hover:text-white"}`,
                            children: cat
                        }, cat, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                            lineNumber: 376,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                    lineNumber: 369,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AnimatePresence, {
                        mode: "popLayout",
                        children: filtered.filter((p)=>p.featured).map((project, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                                layout: true,
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                exit: {
                                    opacity: 0,
                                    scale: 0.95
                                },
                                transition: {
                                    duration: 0.4,
                                    delay: i * 0.1
                                },
                                className: "group relative bg-blue-900/10 backdrop-blur-md border border-blue-500/10 hover:border-blue-500/40 transition-all duration-500 p-8 rounded-2xl overflow-hidden",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute -top-24 -right-24 w-64 h-64 opacity-[0.08] blur-[80px] rounded-full transition-all duration-700 group-hover:opacity-[0.15] group-hover:scale-110",
                                        style: {
                                            background: project.color
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                        lineNumber: 406,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative z-10",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-start justify-between mb-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex flex-col gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-mono text-[10px] tracking-[0.2em] uppercase font-bold",
                                                                style: {
                                                                    color: project.color
                                                                },
                                                                children: project.category
                                                            }, void 0, false, {
                                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                                lineNumber: 414,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-mono text-[10px] text-blue-100/30 uppercase tracking-widest",
                                                                children: project.year
                                                            }, void 0, false, {
                                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                                lineNumber: 420,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                        lineNumber: 413,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex gap-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: project.github,
                                                                className: "text-blue-100/40 hover:text-blue-400 transition-colors",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FiGithub"], {
                                                                    size: 18
                                                                }, void 0, false, {
                                                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                                    lineNumber: 424,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                                lineNumber: 423,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: project.live,
                                                                className: "text-blue-100/40 hover:text-blue-400 transition-colors",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FiExternalLink"], {
                                                                    size: 18
                                                                }, void 0, false, {
                                                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                                    lineNumber: 427,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                                lineNumber: 426,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                        lineNumber: 422,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                lineNumber: 412,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-white font-bold text-3xl mb-4 group-hover:text-blue-400 transition-colors duration-300",
                                                children: project.title
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                lineNumber: 432,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-blue-100/60 text-sm leading-relaxed mb-8 h-12 line-clamp-2",
                                                children: project.description
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                lineNumber: 435,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-wrap gap-x-4 gap-y-2 border-t border-blue-500/10 pt-6",
                                                children: project.tech.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-mono text-[10px] text-blue-500/80 uppercase tracking-wider",
                                                        children: t
                                                    }, t, false, {
                                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                        lineNumber: 439,
                                                        columnNumber: 25
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                lineNumber: 437,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                        lineNumber: 411,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, project.id, true, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                lineNumber: 396,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                        lineNumber: 392,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                    lineNumber: 391,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AnimatePresence, {
                        mode: "popLayout",
                        children: filtered.filter((p)=>!p.featured).map((project, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                                layout: true,
                                initial: {
                                    opacity: 0,
                                    y: 20
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                exit: {
                                    opacity: 0,
                                    y: 10
                                },
                                transition: {
                                    duration: 0.4,
                                    delay: i * 0.05
                                },
                                className: "group bg-blue-900/5 border border-blue-500/5 hover:border-blue-500/30 hover:bg-blue-900/10 transition-all duration-300 p-6 rounded-xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-start justify-between mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-mono text-[9px] tracking-[0.2em] uppercase font-bold",
                                                style: {
                                                    color: project.color
                                                },
                                                children: project.category
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                lineNumber: 466,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: project.github,
                                                        className: "text-blue-100/20 hover:text-blue-400 transition-colors",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FiGithub"], {
                                                            size: 14
                                                        }, void 0, false, {
                                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                            lineNumber: 474,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                        lineNumber: 473,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: project.live,
                                                        className: "text-blue-100/20 hover:text-blue-400 transition-colors",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FiExternalLink"], {
                                                            size: 14
                                                        }, void 0, false, {
                                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                            lineNumber: 477,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                        lineNumber: 476,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                                lineNumber: 472,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                        lineNumber: 465,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-white font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors duration-200",
                                        children: project.title
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                        lineNumber: 481,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-blue-100/40 text-xs leading-relaxed line-clamp-3",
                                        children: project.description
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                        lineNumber: 484,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, project.id, true, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                                lineNumber: 456,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                        lineNumber: 452,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
                    lineNumber: 451,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
            lineNumber: 345,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx",
        lineNumber: 344,
        columnNumber: 5
    }, this);
}
}),
"[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Skills
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module 'framer-motion'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
// "use client";
// import { useRef } from "react";
// import { motion, useInView } from "framer-motion";
// const skillCategories = [
//   {
//     title: "Frontend",
//     skills: [
//       { name: "React / Next.js", level: 95 },
//       { name: "TypeScript", level: 92 },
//       { name: "Tailwind CSS", level: 90 },
//       { name: "Framer Motion", level: 85 },
//       { name: "React Native", level: 80 },
//     ],
//   },
//   {
//     title: "Backend",
//     skills: [
//       { name: "Node.js", level: 90 },
//       { name: "Python / FastAPI", level: 82 },
//       { name: "PostgreSQL", level: 85 },
//       { name: "Redis", level: 78 },
//       { name: "GraphQL", level: 75 },
//     ],
//   },
//   {
//     title: "DevOps / Cloud",
//     skills: [
//       { name: "Docker / K8s", level: 80 },
//       { name: "AWS / Vercel", level: 85 },
//       { name: "CI/CD (GitHub Actions)", level: 88 },
//       { name: "Terraform", level: 70 },
//       { name: "Linux / Bash", level: 82 },
//     ],
//   },
// ];
// const marqueeItems = [
//   "React", "Next.js", "TypeScript", "Node.js", "PostgreSQL",
//   "Docker", "AWS", "Python", "GraphQL", "Redis",
//   "Tailwind", "Prisma", "Kubernetes", "Rust", "Go",
// ];
// export default function Skills() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-100px" });
//   return (
//     <section id="skills" className="py-28 overflow-hidden">
//       {/* Marquee */}
//       <div className="relative border-y border-border py-4 mb-20 overflow-hidden">
//         <div className="flex animate-marquee whitespace-nowrap">
//           {[...marqueeItems, ...marqueeItems].map((item, i) => (
//             <span key={i} className="inline-flex items-center gap-6 mx-6">
//               <span className="font-mono text-sm text-muted tracking-widest uppercase">{item}</span>
//               <span className="text-accent text-xs">✦</span>
//             </span>
//           ))}
//         </div>
//       </div>
//       <div className="px-6 md:px-12 max-w-6xl mx-auto">
//         <motion.div
//           ref={ref}
//           initial={{ opacity: 0, y: 40 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//           className="flex items-center gap-4 mb-16"
//         >
//           <span className="font-mono text-accent text-sm">  </span>
//           <h2 className="font-display font-bold text-4xl md:text-5xl">Skills</h2>
//           <div className="h-px flex-1 max-w-[120px] bg-border" />
//         </motion.div>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {skillCategories.map((category, ci) => (
//             <motion.div
//               key={category.title}
//               initial={{ opacity: 0, y: 50 }}
//               animate={inView ? { opacity: 1, y: 0 } : {}}
//               transition={{ delay: ci * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//               className="bg-surface border border-border p-6"
//             >
//               <h3 className="font-display font-bold text-lg mb-6 flex items-center gap-2">
//                 <span className="w-2 h-2 bg-accent rounded-full" />
//                 {category.title}
//               </h3>
//               <div className="space-y-5">
//                 {category.skills.map((skill, si) => (
//                   <div key={skill.name}>
//                     <div className="flex justify-between items-center mb-1.5">
//                       <span className="font-mono text-xs text-foreground/70">{skill.name}</span>
//                       <span className="font-mono text-xs text-accent">{skill.level}%</span>
//                     </div>
//                     <div className="h-px bg-border relative overflow-hidden">
//                       <motion.div
//                         className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent to-accent-dim"
//                         initial={{ width: 0 }}
//                         animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
//                         transition={{
//                           duration: 1,
//                           delay: ci * 0.15 + si * 0.07 + 0.3,
//                           ease: [0.22, 1, 0.36, 1],
//                         }}
//                       />
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
"use client";
;
;
;
const skillCategories = [
    {
        title: "Frontend",
        skills: [
            {
                name: "React / Next.js",
                level: 95
            },
            {
                name: "TypeScript",
                level: 92
            },
            {
                name: "Tailwind CSS",
                level: 90
            },
            {
                name: "Framer Motion",
                level: 85
            },
            {
                name: "React Native",
                level: 80
            }
        ]
    },
    {
        title: "Backend",
        skills: [
            {
                name: "Node.js",
                level: 90
            },
            {
                name: "Python / FastAPI",
                level: 82
            },
            {
                name: "PostgreSQL",
                level: 85
            },
            {
                name: "Redis",
                level: 78
            },
            {
                name: "GraphQL",
                level: 75
            }
        ]
    },
    {
        title: "DevOps / Cloud",
        skills: [
            {
                name: "Docker / K8s",
                level: 80
            },
            {
                name: "AWS / Vercel",
                level: 85
            },
            {
                name: "CI/CD (GitHub Actions)",
                level: 88
            },
            {
                name: "Terraform",
                level: 70
            },
            {
                name: "Linux / Bash",
                level: 82
            }
        ]
    }
];
const marqueeItems = [
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "Docker",
    "AWS",
    "Python",
    "GraphQL",
    "Redis",
    "Tailwind",
    "Prisma",
    "Kubernetes",
    "Rust",
    "Go"
];
const containerVariants = {
    hidden: {
        opacity: 0
    },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    }
};
const itemVariants = {
    hidden: {
        y: 30,
        opacity: 0
    },
    show: {
        y: 0,
        opacity: 1,
        transition: {
            duration: 0.8,
            ease: [
                0.16,
                1,
                0.3,
                1
            ]
        }
    }
};
function Skills() {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inView = useInView(ref, {
        once: true,
        margin: "-100px"
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "skills",
        className: "relative py-32 bg-[#020617] overflow-hidden px-6 md:px-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-0 left-0 right-0 border-y border-blue-950/40 bg-[#020617] py-6 mb-20 overflow-hidden z-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex animate-marquee whitespace-nowrap",
                    children: [
                        ...marqueeItems,
                        ...marqueeItems
                    ].map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "inline-flex items-center gap-6 mx-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-mono text-[10px] text-blue-200/50 tracking-[0.3em] uppercase font-bold",
                                    children: item
                                }, void 0, false, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                    lineNumber: 199,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-blue-600 text-[10px]",
                                    children: "✦"
                                }, void 0, false, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                    lineNumber: 202,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, i, true, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                            lineNumber: 198,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                    lineNumber: 196,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                lineNumber: 195,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                ref: ref,
                variants: containerVariants,
                initial: "hidden",
                animate: inView ? "show" : "hidden",
                className: "max-w-6xl mx-auto pt-24 relative z-10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                        variants: itemVariants,
                        className: "flex items-center gap-6 mb-20",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "font-black text-4xl md:text-6xl text-white tracking-tighter uppercase",
                                children: [
                                    "Core ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-blue-500 italic font-serif lowercase",
                                        children: "skills"
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                        lineNumber: 218,
                                        columnNumber: 18
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                lineNumber: 217,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-[1px] flex-1 bg-gradient-to-r from-blue-500/30 via-blue-500/10 to-transparent"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                lineNumber: 220,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[10px] text-blue-400 tracking-[0.3em] uppercase hidden md:block",
                                children: "03 / Capabilities"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                lineNumber: 221,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                        lineNumber: 216,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-3 gap-8",
                        children: skillCategories.map((category, ci)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                                variants: itemVariants,
                                transition: {
                                    delay: ci * 0.15 + 0.3
                                },
                                className: "group bg-blue-900/10 backdrop-blur-md border border-blue-500/10 p-8 rounded-xl hover:border-blue-500/30 transition-all duration-300 shadow-lg shadow-blue-950/20",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-display font-bold text-xl text-white mb-8 flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-2 h-2 bg-blue-500 rounded-full group-hover:scale-150 transition-transform duration-300"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                                lineNumber: 236,
                                                columnNumber: 17
                                            }, this),
                                            category.title
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                        lineNumber: 235,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-6",
                                        children: category.skills.map((skill, si)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between items-center mb-2.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-mono text-xs text-blue-100/70",
                                                                children: skill.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                                                lineNumber: 244,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-mono text-xs text-blue-400",
                                                                children: [
                                                                    skill.level,
                                                                    "%"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                                                lineNumber: 245,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                                        lineNumber: 243,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "h-px bg-blue-950/60 relative overflow-hidden",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                                                            className: "absolute inset-y-0 left-0 bg-blue-500",
                                                            initial: {
                                                                width: 0
                                                            },
                                                            animate: inView ? {
                                                                width: `${skill.level}%`
                                                            } : {
                                                                width: 0
                                                            },
                                                            transition: {
                                                                duration: 1.2,
                                                                delay: si * 0.08 + 0.6,
                                                                ease: [
                                                                    0.22,
                                                                    1,
                                                                    0.36,
                                                                    1
                                                                ]
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                                            lineNumber: 249,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                                        lineNumber: 248,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, skill.name, true, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                                lineNumber: 242,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                        lineNumber: 240,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, category.title, true, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                                lineNumber: 229,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                        lineNumber: 227,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                lineNumber: 208,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none"
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
                lineNumber: 269,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx",
        lineNumber: 190,
        columnNumber: 5
    }, this);
}
}),
"[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Experience
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module 'framer-motion'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
// "use client";
// import { useRef, useState } from "react";
// import { motion, useInView, AnimatePresence } from "framer-motion";
// const experiences = [
//   {
//     company: "TechCorp",
//     role: "Senior Full Stack Engineer",
//     period: "2022 — Present",
//     type: "Full-time",
//     description:
//       "Leading the development of a next-gen analytics platform used by 500+ enterprise clients. Architected a microservices migration that reduced infrastructure costs by 40%. Mentoring a team of 6 engineers.",
//     achievements: [
//       "Reduced page load times by 65% through aggressive code splitting and edge caching",
//       "Built real-time collaboration features serving 10k concurrent users",
//       "Led migration from monolith to microservices architecture",
//     ],
//     tech: ["Next.js", "TypeScript", "Go", "Kubernetes", "PostgreSQL"],
//   },
//   {
//     company: "StartupXYZ",
//     role: "Full Stack Developer",
//     period: "2020 — 2022",
//     type: "Full-time",
//     description:
//       "First engineering hire at a Series A startup. Built the entire product from scratch, growing it to 50k users. Shipped 200+ features across web and mobile platforms.",
//     achievements: [
//       "Built and launched the core product in 3 months",
//       "Grew engineering team from 1 to 8 engineers",
//       "Achieved 99.9% uptime through robust monitoring and failover systems",
//     ],
//     tech: ["React", "Node.js", "React Native", "AWS", "MongoDB"],
//   },
//   {
//     company: "Freelance",
//     role: "Frontend Developer",
//     period: "2019 — 2020",
//     type: "Contract",
//     description:
//       "Worked with 15+ clients across e-commerce, fintech, and media industries. Delivered high-performance web applications and design systems.",
//     achievements: [
//       "Delivered 15+ projects across diverse industries",
//       "Built reusable component library used across 5 client projects",
//       "Improved Core Web Vitals scores by average of 45% for all clients",
//     ],
//     tech: ["React", "Vue.js", "Gatsby", "Sass", "Figma"],
//   },
// ];
// export default function Experience() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-100px" });
//   const [active, setActive] = useState(0);
//   return (
//     <section id="experience" className="py-28 px-6 md:px-12 max-w-6xl mx-auto">
//       <motion.div ref={ref}>
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//           className="flex items-center gap-4 mb-16"
//         >
//           <span className="font-mono text-accent text-sm">  </span>
//           <h2 className="font-display font-bold text-4xl md:text-5xl">Experience</h2>
//           <div className="h-px flex-1 max-w-[120px] bg-border" />
//         </motion.div>
//         <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-0 md:gap-12">
//           {/* Company tabs */}
//           <motion.div
//             initial={{ opacity: 0, x: -30 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ delay: 0.2, duration: 0.6 }}
//             className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-border mb-8 md:mb-0"
//           >
//             {experiences.map((exp, i) => (
//               <button
//                 key={exp.company}
//                 onClick={() => setActive(i)}
//                 className={`relative px-5 py-3 text-left font-mono text-sm whitespace-nowrap transition-all duration-200 ${
//                   active === i
//                     ? "text-accent"
//                     : "text-muted hover:text-foreground hover:bg-surface"
//                 }`}
//               >
//                 {active === i && (
//                   <motion.div
//                     layoutId="tab-indicator"
//                     className="absolute left-0 top-0 bottom-0 w-0.5 bg-accent md:block hidden"
//                   />
//                 )}
//                 {exp.company}
//               </button>
//             ))}
//           </motion.div>
//           {/* Content */}
//           <AnimatePresence mode="wait">
//             <motion.div
//               key={active}
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               exit={{ opacity: 0, x: -20 }}
//               transition={{ duration: 0.3 }}
//             >
//               <div className="mb-1">
//                 <h3 className="font-display font-bold text-2xl">
//                   {experiences[active].role}{" "}
//                   <span className="text-accent">@ {experiences[active].company}</span>
//                 </h3>
//               </div>
//               <div className="flex items-center gap-3 mb-6">
//                 <span className="font-mono text-xs text-muted">{experiences[active].period}</span>
//                 <span className="font-mono text-xs border border-border text-muted px-2 py-0.5">
//                   {experiences[active].type}
//                 </span>
//               </div>
//               <p className="text-muted leading-relaxed mb-6">{experiences[active].description}</p>
//               <ul className="space-y-3 mb-8">
//                 {experiences[active].achievements.map((ach, i) => (
//                   <li key={i} className="flex items-start gap-3 text-sm text-muted">
//                     <span className="text-accent mt-0.5 shrink-0">▸</span>
//                     {ach}
//                   </li>
//                 ))}
//               </ul>
//               <div className="flex flex-wrap gap-2">
//                 {experiences[active].tech.map((t) => (
//                   <span
//                     key={t}
//                     className="font-mono text-xs text-accent border border-accent/30 px-3 py-1"
//                   >
//                     {t}
//                   </span>
//                 ))}
//               </div>
//             </motion.div>
//           </AnimatePresence>
//         </div>
//       </motion.div>
//     </section>
//   );
// }
"use client";
;
;
;
const experiences = [
    {
        company: "EDXcellence",
        role: "Full Stack Web Development Intern",
        period: "20/01/26 — 20/03/26",
        type: "Full-time (Remote) ",
        description: "Leading the development of a next-gen analytics platform used by 500+ enterprise clients. Architected a microservices migration that reduced infrastructure costs by 40%. Mentoring a team of 6 engineers.",
        achievements: [
            "Built and launched the core product in 3 months",
            "Grew engineering team from 1 to 8 engineers",
            "Achieved 99.9% uptime through robust monitoring and failover systems"
        ],
        tech: [
            "Node.js",
            "React",
            "React Native",
            "AWS",
            "MongoDB",
            "Render"
        ]
    },
    {
        company: "Bluestock Fintech",
        role: "Software Development Engineer Intern",
        period: "01/08/25 — 30/09/25",
        type: "Full-time (Remote)",
        description: "First engineering hire at a Series A startup. Built the entire product from scratch, growing it to 50k users. Shipped 200+ features across web and mobile platforms.",
        achievements: [
            "Reduced page load times by 65% through aggressive code splitting and edge caching",
            "Built real-time collaboration features serving 10k concurrent users",
            "Led migration from monolith to microservices architecture"
        ],
        tech: [
            "TypeScript",
            "Next.js",
            "Docker",
            "AWS",
            "LangChain",
            "PostgreSQL",
            "WebRTC / Socket.io"
        ]
    },
    {
        company: "Freelance",
        role: "Frontend Developer",
        period: "2019 — 2020",
        type: "Contract",
        description: "Worked with 15+ clients across e-commerce, fintech, and media industries. Delivered high-performance web applications and design systems.",
        achievements: [
            "Delivered 15+ projects across diverse industries",
            "Built reusable component library used across 5 client projects",
            "Improved Core Web Vitals scores by average of 45% for all clients"
        ],
        tech: [
            "React",
            "Vue.js",
            "Gatsby",
            "Sass",
            "Figma"
        ]
    }
];
function Experience() {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inView = useInView(ref, {
        once: true,
        margin: "-100px"
    });
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "experience",
        className: "bg-[#020617] py-32 px-6 md:px-12",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
            ref: ref,
            className: "max-w-6xl mx-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                    initial: {
                        opacity: 0,
                        y: 40
                    },
                    animate: inView ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: 0.7,
                        ease: [
                            0.22,
                            1,
                            0.36,
                            1
                        ]
                    },
                    className: "flex items-center gap-6 mb-20",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "font-black text-4xl md:text-6xl text-white tracking-tighter uppercase",
                            children: [
                                "Career ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-blue-500 italic font-serif lowercase",
                                    children: "history"
                                }, void 0, false, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                    lineNumber: 220,
                                    columnNumber: 20
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                            lineNumber: 219,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-[1px] flex-1 bg-gradient-to-r from-blue-500/30 via-blue-500/10 to-transparent"
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                            lineNumber: 222,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-mono text-[10px] text-blue-400 tracking-[0.3em] uppercase hidden md:block",
                            children: "04 / Experience"
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                            lineNumber: 223,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                    lineNumber: 213,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-[240px_1fr] gap-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                            initial: {
                                opacity: 0,
                                x: -30
                            },
                            animate: inView ? {
                                opacity: 1,
                                x: 0
                            } : {},
                            transition: {
                                delay: 0.2,
                                duration: 0.6
                            },
                            className: "flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-blue-900/40 mb-8 md:mb-0 scrollbar-hide",
                            children: experiences.map((exp, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setActive(i),
                                    className: `relative px-6 py-4 text-left font-mono text-xs tracking-widest uppercase transition-all duration-300 ${active === i ? "text-blue-400 bg-blue-500/5" : "text-blue-100/30 hover:text-white hover:bg-white/5"}`,
                                    children: [
                                        active === i && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                                            layoutId: "active-tab",
                                            className: "absolute left-0 top-0 bottom-0 w-0.5 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] md:block hidden"
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                            lineNumber: 247,
                                            columnNumber: 19
                                        }, this),
                                        exp.company
                                    ]
                                }, exp.company, true, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                    lineNumber: 237,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                            lineNumber: 230,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-h-[400px]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AnimatePresence, {
                                mode: "wait",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                                    initial: {
                                        opacity: 0,
                                        y: 10
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    exit: {
                                        opacity: 0,
                                        y: -10
                                    },
                                    transition: {
                                        duration: 0.4,
                                        ease: "circOut"
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-4",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-white font-bold text-3xl tracking-tight",
                                                children: [
                                                    experiences[active].role,
                                                    " ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-blue-500 font-serif italic ml-2",
                                                        children: [
                                                            "@ ",
                                                            experiences[active].company
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                                        lineNumber: 270,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                                lineNumber: 268,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                            lineNumber: 267,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-4 mb-8",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-mono text-[10px] text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20 uppercase tracking-widest",
                                                    children: experiences[active].period
                                                }, void 0, false, {
                                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                                    lineNumber: 275,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-mono text-[10px] text-blue-100/40 uppercase tracking-widest",
                                                    children: experiences[active].type
                                                }, void 0, false, {
                                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                                    lineNumber: 278,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                            lineNumber: 274,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-blue-100/60 text-lg leading-relaxed mb-8 max-w-3xl",
                                            children: experiences[active].description
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                            lineNumber: 283,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "space-y-4 mb-10",
                                            children: experiences[active].achievements.map((ach, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "flex items-start gap-4 text-blue-100/80 group",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-blue-500 mt-1.5 shrink-0 transition-transform group-hover:translate-x-1",
                                                            children: "▸"
                                                        }, void 0, false, {
                                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                                            lineNumber: 290,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-sm md:text-base leading-relaxed",
                                                            children: ach
                                                        }, void 0, false, {
                                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                                            lineNumber: 291,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, i, true, {
                                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                                    lineNumber: 289,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                            lineNumber: 287,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-3",
                                            children: experiences[active].tech.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-mono text-[10px] text-blue-100/60 bg-blue-900/20 border border-blue-500/10 px-4 py-2 rounded-md hover:border-blue-500/40 transition-colors",
                                                    children: t
                                                }, t, false, {
                                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                                    lineNumber: 298,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                            lineNumber: 296,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, active, true, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                    lineNumber: 260,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                                lineNumber: 259,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                            lineNumber: 258,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
                    lineNumber: 228,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
            lineNumber: 211,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx",
        lineNumber: 210,
        columnNumber: 5
    }, this);
}
}),
"[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Contact
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module 'framer-motion'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/react-icons/fi/index.mjs [app-ssr] (ecmascript)");
// "use client";
// import { useRef, useState } from "react";
// import { motion, useInView } from "framer-motion";
// import { FiGithub, FiTwitter, FiLinkedin, FiMail, FiSend } from "react-icons/fi";
// const socials = [
//   { icon: FiGithub, label: "GitHub", href: "https://github.com", username: "@alexchen" },
//   { icon: FiTwitter, label: "Twitter", href: "https://twitter.com", username: "@alexchen_dev" },
//   { icon: FiLinkedin, label: "LinkedIn", href: "https://linkedin.com", username: "alex-chen" },
//   { icon: FiMail, label: "Email", href: "mailto:alex@example.com", username: "alex@example.com" },
// ];
// export default function Contact() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-100px" });
//   const [sending, setSending] = useState(false);
//   const [sent, setSent] = useState(false);
//   const [form, setForm] = useState({ name: "", email: "", message: "" });
//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setSending(true);
//     // Simulate API call
//     await new Promise((r) => setTimeout(r, 1500));
//     setSending(false);
//     setSent(true);
//   };
//   return (
//     <section id="contact" className="py-28 px-6 md:px-12 max-w-6xl mx-auto">
//       <motion.div ref={ref}>
//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
//           className="flex items-center gap-4 mb-16"
//         >
//           <span className="font-mono text-accent text-sm">  </span>
//           <h2 className="font-display font-bold text-4xl md:text-5xl">Contact</h2>
//           <div className="h-px flex-1 max-w-[120px] bg-border" />
//         </motion.div>
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
//           {/* Left */}
//           <motion.div
//             initial={{ opacity: 0, x: -40 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ delay: 0.2, duration: 0.7 }}
//           >
//             <h3 className="font-display font-bold text-3xl mb-4">
//               Let's build something
//               <br />
//               <span className="gradient-text">remarkable together.</span>
//             </h3>
//             <p className="text-muted leading-relaxed mb-10">
//               Whether you have a project in mind, want to collaborate, or just want to say hi — 
//               my inbox is always open. I'll do my best to get back to you!
//             </p>
//             <div className="space-y-4">
//               {socials.map((social, i) => (
//                 <motion.a
//                   key={social.label}
//                   href={social.href}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={inView ? { opacity: 1, x: 0 } : {}}
//                   transition={{ delay: 0.3 + i * 0.1 }}
//                   className="flex items-center gap-4 group p-3 -ml-3 hover:bg-surface transition-colors duration-200"
//                 >
//                   <div className="w-10 h-10 border border-border group-hover:border-accent flex items-center justify-center transition-colors duration-200">
//                     <social.icon size={16} className="text-muted group-hover:text-accent transition-colors duration-200" />
//                   </div>
//                   <div>
//                     <div className="font-mono text-xs text-muted tracking-wider uppercase">{social.label}</div>
//                     <div className="font-body text-sm text-foreground group-hover:text-accent transition-colors duration-200">
//                       {social.username}
//                     </div>
//                   </div>
//                 </motion.a>
//               ))}
//             </div>
//           </motion.div>
//           {/* Form */}
//           <motion.div
//             initial={{ opacity: 0, x: 40 }}
//             animate={inView ? { opacity: 1, x: 0 } : {}}
//             transition={{ delay: 0.3, duration: 0.7 }}
//           >
//             {sent ? (
//               <motion.div
//                 initial={{ scale: 0.9, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 className="h-full flex flex-col items-center justify-center text-center p-12 bg-surface border border-accent/30"
//               >
//                 <motion.div
//                   animate={{ scale: [1, 1.2, 1] }}
//                   transition={{ duration: 0.5 }}
//                   className="w-16 h-16 bg-accent/10 border border-accent rounded-full flex items-center justify-center mb-4"
//                 >
//                   <span className="text-2xl">✓</span>
//                 </motion.div>
//                 <h4 className="font-display font-bold text-xl mb-2">Message Sent!</h4>
//                 <p className="text-muted text-sm">Thanks for reaching out. I'll reply within 24 hours.</p>
//               </motion.div>
//             ) : (
//               <form onSubmit={handleSubmit} className="space-y-5">
//                 {[
//                   { label: "Name", key: "name", type: "text", placeholder: "John Doe" },
//                   { label: "Email", key: "email", type: "email", placeholder: "john@example.com" },
//                 ].map((field) => (
//                   <div key={field.key}>
//                     <label className="font-mono text-xs text-muted tracking-wider uppercase block mb-2">
//                       {field.label}
//                     </label>
//                     <input
//                       type={field.type}
//                       placeholder={field.placeholder}
//                       value={form[field.key as keyof typeof form]}
//                       onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
//                       required
//                       className="w-full bg-surface border border-border focus:border-accent outline-none px-4 py-3 font-mono text-sm text-foreground placeholder-muted transition-colors duration-200"
//                     />
//                   </div>
//                 ))}
//                 <div>
//                   <label className="font-mono text-xs text-muted tracking-wider uppercase block mb-2">
//                     Message
//                   </label>
//                   <textarea
//                     rows={5}
//                     placeholder="Tell me about your project..."
//                     value={form.message}
//                     onChange={(e) => setForm({ ...form, message: e.target.value })}
//                     required
//                     className="w-full bg-surface border border-border focus:border-accent outline-none px-4 py-3 font-mono text-sm text-foreground placeholder-muted resize-none transition-colors duration-200"
//                   />
//                 </div>
//                 <motion.button
//                   type="submit"
//                   disabled={sending}
//                   whileHover={{ scale: 1.02 }}
//                   whileTap={{ scale: 0.98 }}
//                   className="w-full flex items-center justify-center gap-2 bg-accent text-background font-mono text-sm font-bold py-4 hover:bg-accent-dim transition-colors duration-200 disabled:opacity-70"
//                 >
//                   {sending ? (
//                     <motion.div
//                       animate={{ rotate: 360 }}
//                       transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
//                       className="w-4 h-4 border border-background border-t-transparent rounded-full"
//                     />
//                   ) : (
//                     <>
//                       Send Message <FiSend size={14} />
//                     </>
//                   )}
//                 </motion.button>
//               </form>
//             )}
//           </motion.div>
//         </div>
//       </motion.div>
//     </section>
//   );
// }
"use client";
;
;
;
;
const socials = [
    {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FiGithub"],
        label: "GitHub",
        href: "https://github.com",
        username: "@vishalkumar"
    },
    {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FiTwitter"],
        label: "Twitter",
        href: "https://twitter.com",
        username: "@vishal_dev"
    },
    {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FiLinkedin"],
        label: "LinkedIn",
        href: "https://linkedin.com",
        username: "vishal-kumar"
    },
    {
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FiMail"],
        label: "Email",
        href: "mailto:vishal637848@gmail.com",
        username: "vishal637848@gmail.com"
    }
];
function Contact() {
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inView = useInView(ref, {
        once: true,
        margin: "-100px"
    });
    const [sending, setSending] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [sent, setSent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [form, setForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        name: "",
        email: "",
        message: ""
    });
    const handleSubmit = async (e)=>{
        e.preventDefault();
        setSending(true);
        // Simulate API call
        await new Promise((r)=>setTimeout(r, 1500));
        setSending(false);
        setSent(true);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "contact",
        className: "bg-[#020617] py-32 px-6 md:px-12",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
            ref: ref,
            className: "max-w-6xl mx-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                    initial: {
                        opacity: 0,
                        y: 40
                    },
                    animate: inView ? {
                        opacity: 1,
                        y: 0
                    } : {},
                    transition: {
                        duration: 0.7,
                        ease: [
                            0.22,
                            1,
                            0.36,
                            1
                        ]
                    },
                    className: "flex items-center gap-6 mb-20",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "font-black text-4xl md:text-6xl text-white tracking-tighter uppercase",
                            children: [
                                "Get in ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-blue-500 italic font-serif lowercase",
                                    children: "touch"
                                }, void 0, false, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                    lineNumber: 215,
                                    columnNumber: 20
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                            lineNumber: 214,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-[1px] flex-1 bg-gradient-to-r from-blue-500/30 via-blue-500/10 to-transparent"
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                            lineNumber: 217,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "font-mono text-[10px] text-blue-400 tracking-[0.3em] uppercase hidden md:block",
                            children: "05 / Connection"
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                            lineNumber: 218,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                    lineNumber: 208,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 lg:grid-cols-2 gap-16",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                            initial: {
                                opacity: 0,
                                x: -40
                            },
                            animate: inView ? {
                                opacity: 1,
                                x: 0
                            } : {},
                            transition: {
                                delay: 0.2,
                                duration: 0.7
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-bold text-3xl md:text-4xl text-white mb-6 tracking-tight",
                                    children: [
                                        "Let's build something",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                            lineNumber: 232,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400",
                                            children: "remarkable together."
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                            lineNumber: 233,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                    lineNumber: 230,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-blue-100/60 leading-relaxed text-lg mb-12 max-w-md",
                                    children: "Whether you have a project in mind, want to collaborate, or just want to say hi — my inbox is always open. I'll do my best to get back to you!"
                                }, void 0, false, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                    lineNumber: 237,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-6",
                                    children: socials.map((social, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.a, {
                                            href: social.href,
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            initial: {
                                                opacity: 0,
                                                x: -20
                                            },
                                            animate: inView ? {
                                                opacity: 1,
                                                x: 0
                                            } : {},
                                            transition: {
                                                delay: 0.3 + i * 0.1
                                            },
                                            className: "flex items-center gap-5 group",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-12 h-12 border border-blue-500/20 bg-blue-500/5 group-hover:bg-blue-500 group-hover:border-blue-500 flex items-center justify-center transition-all duration-300 rounded-lg",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(social.icon, {
                                                        size: 18,
                                                        className: "text-blue-400 group-hover:text-white transition-colors duration-300"
                                                    }, void 0, false, {
                                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                                        lineNumber: 255,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                                    lineNumber: 254,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "font-mono text-[10px] text-blue-500 tracking-[0.2em] uppercase font-bold",
                                                            children: social.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                                            lineNumber: 258,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-blue-100/80 group-hover:text-blue-400 transition-colors duration-300",
                                                            children: social.username
                                                        }, void 0, false, {
                                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                                            lineNumber: 259,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                                    lineNumber: 257,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, social.label, true, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                            lineNumber: 244,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                    lineNumber: 242,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                            lineNumber: 225,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                            initial: {
                                opacity: 0,
                                x: 40
                            },
                            animate: inView ? {
                                opacity: 1,
                                x: 0
                            } : {},
                            transition: {
                                delay: 0.3,
                                duration: 0.7
                            },
                            children: sent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                                initial: {
                                    scale: 0.9,
                                    opacity: 0
                                },
                                animate: {
                                    scale: 1,
                                    opacity: 1
                                },
                                className: "h-full flex flex-col items-center justify-center text-center p-12 bg-blue-900/10 border border-blue-500/20 rounded-2xl backdrop-blur-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-16 h-16 bg-blue-500/20 border border-blue-500 rounded-full flex items-center justify-center mb-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-blue-400 text-2xl",
                                            children: "✓"
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                            lineNumber: 281,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                        lineNumber: 280,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        className: "text-white font-bold text-2xl mb-3",
                                        children: "Message Sent!"
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                        lineNumber: 283,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-blue-100/60",
                                        children: "Thanks for reaching out. I'll reply within 24 hours."
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                        lineNumber: 284,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                lineNumber: 275,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                onSubmit: handleSubmit,
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                                        children: [
                                            {
                                                label: "Name",
                                                key: "name",
                                                type: "text",
                                                placeholder: "Your Name"
                                            },
                                            {
                                                label: "Email",
                                                key: "email",
                                                type: "email",
                                                placeholder: "your@email.com"
                                            }
                                        ].map((field)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "font-mono text-[10px] text-blue-400 tracking-[0.2em] uppercase block mb-3 font-bold",
                                                        children: field.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                                        lineNumber: 294,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: field.type,
                                                        placeholder: field.placeholder,
                                                        value: form[field.key],
                                                        onChange: (e)=>setForm({
                                                                ...form,
                                                                [field.key]: e.target.value
                                                            }),
                                                        required: true,
                                                        className: "w-full bg-blue-900/10 border border-blue-500/10 focus:border-blue-500/50 outline-none px-5 py-4 font-mono text-sm text-white placeholder-blue-100/20 transition-all duration-300 rounded-xl"
                                                    }, void 0, false, {
                                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                                        lineNumber: 297,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, field.key, true, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                                lineNumber: 293,
                                                columnNumber: 21
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                        lineNumber: 288,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "font-mono text-[10px] text-blue-400 tracking-[0.2em] uppercase block mb-3 font-bold",
                                                children: "Message"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                                lineNumber: 310,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                                rows: 5,
                                                placeholder: "Tell me about your project...",
                                                value: form.message,
                                                onChange: (e)=>setForm({
                                                        ...form,
                                                        message: e.target.value
                                                    }),
                                                required: true,
                                                className: "w-full bg-blue-900/10 border border-blue-500/10 focus:border-blue-500/50 outline-none px-5 py-4 font-mono text-sm text-white placeholder-blue-100/20 resize-none transition-all duration-300 rounded-xl"
                                            }, void 0, false, {
                                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                                lineNumber: 313,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                        lineNumber: 309,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.button, {
                                        type: "submit",
                                        disabled: sending,
                                        whileHover: {
                                            scale: 1.01
                                        },
                                        whileTap: {
                                            scale: 0.99
                                        },
                                        className: "w-full flex items-center justify-center gap-3 bg-blue-600 text-white font-mono text-xs font-bold py-5 hover:bg-blue-500 transition-all duration-300 disabled:opacity-70 rounded-xl tracking-[0.2em] shadow-lg shadow-blue-950/20",
                                        children: sending ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.div, {
                                            animate: {
                                                rotate: 360
                                            },
                                            transition: {
                                                repeat: Infinity,
                                                duration: 1,
                                                ease: "linear"
                                            },
                                            className: "w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                            lineNumber: 331,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                "SEND MESSAGE ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FiSend"], {
                                                    size: 16
                                                }, void 0, false, {
                                                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                                    lineNumber: 338,
                                                    columnNumber: 36
                                                }, this)
                                            ]
                                        }, void 0, true)
                                    }, void 0, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                        lineNumber: 323,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                                lineNumber: 287,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                            lineNumber: 269,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
                    lineNumber: 223,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
            lineNumber: 206,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx",
        lineNumber: 205,
        columnNumber: 5
    }, this);
}
}),
"[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
(()=>{
    const e = new Error("Cannot find module 'framer-motion'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/react-icons/fi/index.mjs [app-ssr] (ecmascript)");
// "use client";
// import { motion } from "framer-motion";
// import { FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";
// export default function Footer() {
//   const currentYear = new Date().getFullYear();
//   return (
//     <footer className="border-t border-border px-6 md:px-12 py-10">
//       <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
//         <div className="font-mono text-xs text-muted">
//           Designed &amp; Built by{" "}
//           <span className="text-accent">Alex Chen</span> © {currentYear}
//         </div>
//         <div className="flex items-center gap-4">
//           <span className="font-mono text-xs text-muted/40">v2.0.0</span>
//           <span className="w-px h-3 bg-border" />
//           {[
//             { icon: FiGithub, href: "https://github.com" },
//             { icon: FiTwitter, href: "https://twitter.com" },
//             { icon: FiLinkedin, href: "https://linkedin.com" },
//           ].map(({ icon: Icon, href }) => (
//             <motion.a
//               key={href}
//               href={href}
//               target="_blank"
//               rel="noopener noreferrer"
//               whileHover={{ y: -2 }}
//               className="text-muted hover:text-accent transition-colors duration-200"
//             >
//               <Icon size={15} />
//             </motion.a>
//           ))}
//         </div>
//         <motion.button
//           onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//           whileHover={{ y: -2 }}
//           className="font-mono text-xs text-muted hover:text-accent transition-colors duration-200"
//         >
//           Back to top ↑
//         </motion.button>
//       </div>
//     </footer>
//   );
// }
"use client";
;
;
;
function Footer() {
    const currentYear = new Date().getFullYear();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "bg-[#020617] border-t border-blue-900/30 px-6 md:px-12 py-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "font-mono text-[10px] text-blue-100/40 tracking-wider text-center md:text-left",
                        children: [
                            "Designed & Built by",
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-blue-400 font-bold uppercase tracking-widest px-1",
                                children: "Vishal Kumar"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                                lineNumber: 68,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "mx-2",
                                children: "©"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this),
                            " ",
                            currentYear
                        ]
                    }, void 0, true, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-[9px] text-blue-900 tracking-tighter uppercase font-black",
                                children: "v3.0.1"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                                lineNumber: 76,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-[1px] h-3 bg-blue-900/50"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-5",
                                children: [
                                    {
                                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FiGithub"],
                                        href: "https://github.com/yourusername"
                                    },
                                    {
                                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FiTwitter"],
                                        href: "https://twitter.com/yourusername"
                                    },
                                    {
                                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$react$2d$icons$2f$fi$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["FiLinkedin"],
                                        href: "https://linkedin.com/in/yourusername"
                                    }
                                ].map(({ icon: Icon, href })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.a, {
                                        href: href,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        whileHover: {
                                            y: -3,
                                            scale: 1.1
                                        },
                                        className: "text-blue-100/30 hover:text-blue-400 transition-all duration-300",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                            size: 16
                                        }, void 0, false, {
                                            fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                                            lineNumber: 92,
                                            columnNumber: 17
                                        }, this)
                                    }, href, false, {
                                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                                        lineNumber: 84,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                                lineNumber: 78,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(motion.button, {
                        onClick: ()=>window.scrollTo({
                                top: 0,
                                behavior: "smooth"
                            }),
                        whileHover: {
                            y: -3
                        },
                        className: "group font-mono text-[10px] text-blue-100/30 hover:text-blue-400 transition-all duration-300 flex items-center gap-2 uppercase tracking-widest font-bold",
                        children: [
                            "Back to top",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "group-hover:-translate-y-1 transition-transform duration-300 inline-block text-xs",
                                children: "↑"
                            }, void 0, false, {
                                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                                lineNumber: 105,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                        lineNumber: 99,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-8 text-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-[2px] w-8 bg-blue-500/20 mx-auto rounded-full"
                }, void 0, false, {
                    fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                    lineNumber: 112,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
}),
"[project]/OneDrive/Desktop/Applications/portfolio/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$CustomCursor$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/components/CustomCursor.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Navbar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/components/Navbar.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Hero$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/components/Hero.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$About$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/components/About.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Projects$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/components/Projects.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Skills$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/components/Skills.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Experience$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/components/Experience.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Contact$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/components/Contact.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/OneDrive/Desktop/Applications/portfolio/components/Footer.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
function Home() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$CustomCursor$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/app/page.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Navbar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/app/page.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Hero$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/app/page.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$About$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/app/page.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Projects$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/app/page.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Skills$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/app/page.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Experience$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/app/page.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Contact$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/app/page.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$OneDrive$2f$Desktop$2f$Applications$2f$portfolio$2f$components$2f$Footer$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/OneDrive/Desktop/Applications/portfolio/app/page.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/OneDrive/Desktop/Applications/portfolio/app/page.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=OneDrive_Desktop_Applications_portfolio_10vz22o._.js.map