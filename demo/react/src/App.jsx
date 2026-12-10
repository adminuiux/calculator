import { useEffect, useRef, useState } from "react";
import { AdminUIUXCalculator } from "@adminuiux/calculator";

export default function App() {
    const calcRef = useRef(null);
    const [theme, setTheme] = useState(() => localStorage.getItem("adminuiux-theme") || document.documentElement.getAttribute("data-bs-theme") || "light");

    useEffect(() => {
        document.documentElement.setAttribute("data-bs-theme", theme);
        localStorage.setItem("adminuiux-theme", theme);
    }, [theme]);

    useEffect(() => {
        if (!calcRef.current) return;
        const instance = AdminUIUXCalculator.init(calcRef.current);
        return () => instance?.destroy();
    }, []);

    return (
        <>
            <header className="adminuiux-header adminuiux-index-header fixed-top" aria-label="Main Header">
                <div className="container-fluid">
                    <nav className="navbar" aria-label="Main Navigation">
                        <a className="navbar-brand me-auto" href="https://adminuiux.com" target="_blank" rel="noopener noreferrer">
                            <img src="../../../../../../images/logo.png" alt="AdminUIUX Logo" className="me-4" />
                            <div className="brand-name">
                                <h5 className="mb-0 company-name">
                                    Admin<span className="fw-bold">UIUX</span>
                                </h5>
                                <p className="tagline opacity-75">Enterprise UIUX</p>
                            </div>
                        </a>
                        <div>
                            <button type="button" className="btn-icon btn-link theme-primary rounded-10" onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))} title="Toggle Light/Dark Mode" aria-label="Toggle Light/Dark Mode">
                                <i className={theme === "dark" ? "bi bi-sun" : "bi bi-moon-stars"}></i>
                            </button>
                        </div>
                    </nav>
                </div>
                <div className="gradient-blur-top"></div>
            </header>

            <main className="demo-main">
                <div className="container">
                    <div className="row justify-content-center mb-6 text-center">
                        <div className="col-12 lg:col-8">
                            <span className="badge badge-subtle theme-info mb-2">React Demo</span>
                            <h3 className="mb-2">@adminuiux/calculator</h3>
                            <p className="small fg-secondary mb-0">
                                React component wrapper mounting the plugin <code>dist</code> bundle.
                            </p>
                        </div>
                    </div>

                    <div className="text-center">
                        <section ref={calcRef} className="card w-auto d-inline-block mx-auto calculator rounded-8 shadow raised border-0" aria-label="Rounded Style Smart Calculator" data-calculator-type="basic" style={{ maxWidth: "200px" }}>
                            <div className="card-body">
                                <div>
                                    <div className="p-4 mb-5 calculator-screen rounded-6 theme-dark fg-white" style={{ maxWidth: "180px" }}>
                                        <p className="opacity-75 mb-2 small font-monospace text-end calculator-history" data-calc-history>
                                            &nbsp;
                                        </p>
                                        <h6 className="mb-0 font-monospace text-end calculator-display" data-calc-display aria-live="polite" aria-atomic="true" style={{ minHeight: "1.25rem" }}>
                                            0
                                        </h6>
                                    </div>
                                    <div className="row g-4 mb-3" role="group" aria-label="Calculator controls and operations">
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-danger" data-calc-action="clear" title="All Clear" aria-label="Clear all">
                                                C
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-secondary" data-calc-action="backspace" title="Backspace" aria-label="Backspace">
                                                <i className="bi bi-backspace"></i>
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-secondary" data-calc-action="percent" title="Percentage" aria-label="Percentage">
                                                %
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-primary" data-calc-action="operator" data-val="/" title="Divide" aria-label="Divide">
                                                ÷
                                            </button>
                                        </div>
                                    </div>
                                    <div className="row g-4 mb-3" role="group" aria-label="Number row 7 to 9 and multiply">
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="7" aria-label="7">
                                                7
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="8" aria-label="8">
                                                8
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="9" aria-label="9">
                                                9
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-primary" data-calc-action="operator" data-val="*" title="Multiply" aria-label="Multiply">
                                                ×
                                            </button>
                                        </div>
                                    </div>
                                    <div className="row g-4 mb-3" role="group" aria-label="Number row 4 to 6 and subtract">
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="4" aria-label="4">
                                                4
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="5" aria-label="5">
                                                5
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="6" aria-label="6">
                                                6
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-primary" data-calc-action="operator" data-val="-" title="Subtract" aria-label="Subtract">
                                                −
                                            </button>
                                        </div>
                                    </div>
                                    <div className="row g-4 mb-3" role="group" aria-label="Number row 1 to 3 and add">
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="1" aria-label="1">
                                                1
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="2" aria-label="2">
                                                2
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="3" aria-label="3">
                                                3
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-primary" data-calc-action="operator" data-val="+" title="Add" aria-label="Add">
                                                +
                                            </button>
                                        </div>
                                    </div>
                                    <div className="row g-4" role="group" aria-label="Negate, zero, decimal point, and equals">
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-secondary" data-calc-action="negate" title="Toggle Positive/Negative" aria-label="Toggle positive or negative">
                                                ±
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="0" aria-label="0">
                                                0
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="." aria-label="Decimal point">
                                                .
                                            </button>
                                        </div>
                                        <div className="col-3">
                                            <button type="button" className="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-primary" data-calc-action="equals" title="Calculate Total" aria-label="Equals, calculate total">
                                                =
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </main>
        </>
    );
}
