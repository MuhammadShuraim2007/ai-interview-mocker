import { SignIn } from "@clerk/nextjs";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export default function Page() {
  return (
    <section
      className={`${display.variable} ${body.variable} ${mono.variable} min-h-screen bg-[#05060b]`}
      style={{ fontFamily: "var(--font-body)" }}
    >
      <div className="lg:grid lg:min-h-screen lg:grid-cols-12">
        {/* Left: intro + a small static transcript preview */}
        <section className="flex flex-col justify-center px-8 py-16 lg:col-span-6 lg:px-16">
          <div className="mx-auto w-full max-w-md">
            <a href="#" className="inline-flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-md bg-indigo-500/15 ring-1 ring-indigo-400/40">
                <svg
                  className="size-4 text-cyan-300"
                  viewBox="0 0 28 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0.41 10.3847C1.14777 7.4194 2.85643 4.7861 5.2639 2.90424C7.6714 1.02234 10.6393 0 13.695 0C16.7507 0 19.7186 1.02234 22.1261 2.90424C24.5336 4.7861 26.2422 7.4194 26.98 10.3847H25.78C23.7557 10.3549 21.7729 10.9599 20.11 12.1147C20.014 12.1842 19.9138 12.2477 19.81 12.3047H19.67C19.5662 12.2477 19.466 12.1842 19.37 12.1147C17.6924 10.9866 15.7166 10.3841 13.695 10.3841C11.6734 10.3841 9.6976 10.9866 8.02 12.1147C7.924 12.1842 7.8238 12.2477 7.72 12.3047H7.58C7.4762 12.2477 7.376 12.1842 7.28 12.1147C5.6171 10.9599 3.6343 10.3549 1.61 10.3847H0.41ZM23.62 16.6547C24.236 16.175 24.9995 15.924 25.78 15.9447H27.39V12.7347H25.78C24.4052 12.7181 23.0619 13.146 21.95 13.9547C21.3243 14.416 20.5674 14.6649 19.79 14.6649C19.0126 14.6649 18.2557 14.416 17.63 13.9547C16.4899 13.1611 15.1341 12.7356 13.745 12.7356C12.3559 12.7356 11.0001 13.1611 9.86 13.9547C9.2343 14.416 8.4774 14.6649 7.7 14.6649C6.9226 14.6649 6.1657 14.416 5.54 13.9547C4.4144 13.1356 3.0518 12.7072 1.66 12.7347H0V15.9447H1.61C2.39051 15.924 3.154 16.175 3.77 16.6547C4.908 17.4489 6.2623 17.8747 7.65 17.8747C9.0377 17.8747 10.392 17.4489 11.53 16.6547C12.1468 16.1765 12.9097 15.9257 13.69 15.9447C14.4708 15.9223 15.2348 16.1735 15.85 16.6547C16.9901 17.4484 18.3459 17.8738 19.735 17.8738C21.1241 17.8738 22.4799 17.4484 23.62 16.6547ZM23.62 22.3947C24.236 21.915 24.9995 21.664 25.78 21.6847H27.39V18.4747H25.78C24.4052 18.4581 23.0619 18.886 21.95 19.6947C21.3243 20.156 20.5674 20.4049 19.79 20.4049C19.0126 20.4049 18.2557 20.156 17.63 19.6947C16.4899 18.9011 15.1341 18.4757 13.745 18.4757C12.3559 18.4757 11.0001 18.9011 9.86 19.6947C9.2343 20.156 8.4774 20.4049 7.7 20.4049C6.9226 20.4049 6.1657 20.156 5.54 19.6947C4.4144 18.8757 3.0518 18.4472 1.66 18.4747H0V21.6847H1.61C2.39051 21.664 3.154 21.915 3.77 22.3947C4.908 23.1889 6.2623 23.6147 7.65 23.6147C9.0377 23.6147 10.392 23.1889 11.53 22.3947C12.1468 21.9165 12.9097 21.6657 13.69 21.6847C14.4708 21.6623 15.2348 21.9135 15.85 22.3947C16.9901 23.1884 18.3459 23.6138 19.735 23.6138C21.1241 23.6138 22.4799 23.1884 23.62 22.3947Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
              <span
                className="text-sm font-semibold tracking-wide text-slate-200"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Interview Mocker
              </span>
            </a>

            <h1
              className="mt-10 text-4xl font-semibold leading-[1.1] text-white sm:text-[2.75rem]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Walk in ready.
              <br />
              <span className="text-cyan-300">Every time.</span>
            </h1>

            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-slate-400">
              Practice with an AI interviewer, get feedback on every answer,
              and see exactly what to fix before the real thing.
            </p>

            {/* Small transcript preview — one subtle animation only */}
            <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4">
              <p
                className="text-[13px] text-slate-400"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                <span className="text-indigo-300">AI ·</span> Tell me about a
                time you disagreed with a teammate.
              </p>
              <p
                className="mt-2 flex items-center text-[13px] text-slate-200"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                <span className="text-cyan-300">You ·</span>
                <span className="ml-1.5">In my last sprint, I pushed back on&hellip;</span>
                <span className="ml-0.5 h-3.5 w-[2px] animate-pulse bg-cyan-300/80" />
              </p>
            </div>

            <p className="mt-6 text-[13px] text-slate-500">
              2,400+ mock interviews run this week
            </p>
          </div>
        </section>

        {/* Right: Clerk sign-in */}
        <main className="flex items-center justify-center bg-[#0a0b12] px-8 py-16 lg:col-span-6 lg:px-16">
          <div className="w-full max-w-sm">
            <h2
              className="text-xl font-semibold text-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Sign in to keep practicing
            </h2>
            <p className="mt-1.5 text-sm text-slate-400">
              Pick up your next mock interview where you left off.
            </p>

            <div className="mt-8">
              <SignIn
                appearance={{
                  variables: {
                    fontFamily: "var(--font-body)",
                    fontFamilyButtons: "var(--font-body)",
                    fontSize: "0.875rem",
                    colorPrimary: "#4f46e5",
                    colorBackground: "transparent",
                    colorText: "#e5e7eb",
                    colorTextSecondary: "#94a3b8",
                    colorInputBackground: "rgba(255,255,255,0.04)",
                    colorInputText: "#f1f5f9",
                    colorNeutral: "#94a3b8",
                    borderRadius: "0.625rem",
                  },
                  elements: {
                    card: "shadow-none border-0 p-0 w-full bg-transparent",
                    headerTitle: "hidden",
                    headerSubtitle: "hidden",
                    socialButtonsBlockButton:
                      "border-white/10 bg-white/[0.03] hover:bg-white/[0.06] text-slate-200 text-sm font-medium",
                    socialButtonsIconButton:
                      "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]",
                    dividerLine: "bg-white/10",
                    dividerText: "text-slate-500 text-xs uppercase tracking-wide",
                    formFieldLabel: "text-sm font-medium text-slate-300",
                    formFieldInput:
                      "border-white/10 bg-white/[0.04] text-slate-100 text-sm placeholder:text-slate-500 focus:border-indigo-400 focus:ring-indigo-400",
                    formButtonPrimary:
                      "bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium normal-case shadow-none transition-colors",
                    footerActionText: "text-sm text-slate-400",
                    footerActionLink:
                      "text-sm font-medium text-cyan-300 hover:text-cyan-200",
                    identityPreviewText: "text-slate-300",
                    identityPreviewEditButton: "text-cyan-300",
                    formFieldInputShowPasswordButton: "text-slate-400",
                  },
                }}
              />
            </div>
          </div>
        </main>
      </div>
    </section>
  );
}