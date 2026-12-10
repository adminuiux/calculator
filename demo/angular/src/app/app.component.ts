import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from "@angular/core";
import { AdminUIUXCalculator } from "@adminuiux/calculator";

@Component({
    selector: "app-root",
    standalone: true,
    template: `
        <header class="adminuiux-header adminuiux-index-header fixed-top" aria-label="Main Header">
            <div class="container-fluid">
                <nav class="navbar" aria-label="Main Navigation">
                    <a class="navbar-brand me-auto" href="https://adminuiux.com" target="_blank" rel="noopener noreferrer">
                        <img src="../../../../../../images/logo.png" alt="AdminUIUX Logo" class="me-4" />
                        <div class="brand-name">
                            <h5 class="mb-0 company-name">Admin<span class="fw-bold">UIUX</span></h5>
                            <p class="tagline opacity-75">Enterprise UIUX</p>
                        </div>
                    </a>
                    <div>
                        <button type="button" class="btn-icon btn-link theme-primary rounded-10" (click)="toggleTheme()" title="Toggle Light/Dark Mode" aria-label="Toggle Light/Dark Mode">
                            <i [class]="theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars'"></i>
                        </button>
                    </div>
                </nav>
            </div>
            <div class="gradient-blur-top"></div>
        </header>

        <main class="demo-main">
            <div class="container">
                <div class="row justify-content-center mb-6 text-center">
                    <div class="col-12 lg:col-8">
                        <span class="badge badge-subtle theme-danger mb-2">Angular Demo</span>
                        <h3 class="mb-2">&#64;adminuiux/calculator</h3>
                        <p class="small fg-secondary mb-0">Angular standalone component mounting the plugin <code>dist</code> bundle.</p>
                    </div>
                </div>

                <div class="text-center">
                    <section #calcRoot class="card w-auto d-inline-block mx-auto calculator rounded-8 shadow raised border-0" aria-label="Rounded Style Smart Calculator" data-calculator-type="basic" style="max-width: 200px;">
                        <div class="card-body">
                            <div>
                                <div class="p-4 mb-5 calculator-screen rounded-6 theme-dark fg-white" style="max-width: 180px;">
                                    <p class="opacity-75 mb-2 small font-monospace text-end calculator-history" data-calc-history>&nbsp;</p>
                                    <h6 class="mb-0 font-monospace text-end calculator-display" data-calc-display aria-live="polite" aria-atomic="true" style="min-height: 1.25rem;">0</h6>
                                </div>
                                <div class="row g-4 mb-3" role="group" aria-label="Calculator controls and operations">
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-danger" data-calc-action="clear" title="All Clear" aria-label="Clear all">C</button></div>
                                    <div class="col-3">
                                        <button type="button" class="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-secondary" data-calc-action="backspace" title="Backspace" aria-label="Backspace"><i class="bi bi-backspace"></i></button>
                                    </div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-secondary" data-calc-action="percent" title="Percentage" aria-label="Percentage">%</button></div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-primary" data-calc-action="operator" data-val="/" title="Divide" aria-label="Divide">÷</button></div>
                                </div>
                                <div class="row g-4 mb-3" role="group" aria-label="Number row 7 to 9 and multiply">
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="7" aria-label="7">7</button></div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="8" aria-label="8">8</button></div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="9" aria-label="9">9</button></div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-primary" data-calc-action="operator" data-val="*" title="Multiply" aria-label="Multiply">×</button></div>
                                </div>
                                <div class="row g-4 mb-3" role="group" aria-label="Number row 4 to 6 and subtract">
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="4" aria-label="4">4</button></div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="5" aria-label="5">5</button></div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="6" aria-label="6">6</button></div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-primary" data-calc-action="operator" data-val="-" title="Subtract" aria-label="Subtract">−</button></div>
                                </div>
                                <div class="row g-4 mb-3" role="group" aria-label="Number row 1 to 3 and add">
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="1" aria-label="1">1</button></div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="2" aria-label="2">2</button></div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="3" aria-label="3">3</button></div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-primary" data-calc-action="operator" data-val="+" title="Add" aria-label="Add">+</button></div>
                                </div>
                                <div class="row g-4" role="group" aria-label="Negate, zero, decimal point, and equals">
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-secondary" data-calc-action="negate" title="Toggle Positive/Negative" aria-label="Toggle positive or negative">±</button></div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="0" aria-label="0">0</button></div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon rounded-circle calculator-btn theme-primary" data-calc-action="num" data-val="." aria-label="Decimal point">.</button></div>
                                    <div class="col-3"><button type="button" class="btn-sm btn-icon btn-solid rounded-circle calculator-btn theme-primary" data-calc-action="equals" title="Calculate Total" aria-label="Equals, calculate total">=</button></div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </main>
    `,
})
export class AppComponent implements AfterViewInit, OnDestroy {
    @ViewChild("calcRoot") calcRoot?: ElementRef<HTMLElement>;
    theme = localStorage.getItem("adminuiux-theme") || document.documentElement.getAttribute("data-bs-theme") || "light";
    private calcInstance: AdminUIUXCalculator | null = null;

    constructor() {
        document.documentElement.setAttribute("data-bs-theme", this.theme);
    }

    toggleTheme(): void {
        this.theme = this.theme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-bs-theme", this.theme);
        localStorage.setItem("adminuiux-theme", this.theme);
    }

    ngAfterViewInit(): void {
        const el = this.calcRoot?.nativeElement;
        if (el) {
            this.calcInstance = AdminUIUXCalculator.init(el);
        }
    }

    ngOnDestroy(): void {
        this.calcInstance?.destroy();
    }
}
