import Image from "next/image";
import FormContainer from "./FormContainer";

export default function LoginForm({ onLogin, onRequest, error, loading }) {
  function performLogin(formData) {
    onLogin?.(formData.username, formData.password);
  }

  function navigateRequest() {
    onRequest?.();
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-[#03040a]">
      <div className="w-full max-w-4xl max-h-[calc(100vh-64px)] overflow-hidden rounded-[2rem] border border-white/10 bg-[#080a13]/95 shadow-2xl shadow-black/50">
        <div className="grid min-h-[520px] grid-cols-1 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative hidden overflow-hidden rounded-l-[2rem] lg:block">
            <div className="absolute inset-0 bg-[#07090f]" />
            <Image
              src="/FinalBanner01.png"
              layout="fill"
              objectFit="cover"
              alt="MAS insight background"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#02030a]/90 via-transparent to-[#02030a]/95" />
          </div>
          <div className="flex items-center p-8 sm:p-10">
            <div className="w-full max-w-md mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-200">
                Local Demo
              </div>
              <div className="mt-6 flex justify-center">
                <Image
                  src="/MAS.png"
                  alt="MAS logo"
                  width={150}
                  height={70}
                  objectFit="contain"
                />
              </div>
              <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white">
                Modern MAS Insight
              </h1>
              <p className="mt-4 text-sm leading-7 text-slate-300">
                Sign in locally with demo credentials to explore the dashboard, tours, and analytics in a compact black theme.
              </p>
              <div className="mt-6 rounded-[1.75rem] border border-white/10 bg-[#0e111b] p-4 shadow-lg shadow-black/20">
                <div className="flex items-center justify-between rounded-2xl bg-[#0b0d16] px-4 py-3 text-sm text-slate-300">
                  <span className="font-semibold text-white">Demo Credentials</span>
                  <span className="rounded-full bg-[#131825] px-3 py-1 text-xs uppercase tracking-[0.24em] text-slate-300">Local</span>
                </div>
                <div className="mt-4 grid gap-2 text-sm text-slate-200">
                  <div className="rounded-2xl bg-[#090b13] px-4 py-3">admin / Password123!</div>
                  <div className="rounded-2xl bg-[#090b13] px-4 py-3">visitor / Visitor123!</div>
                </div>
              </div>
              <FormContainer className="mt-8 space-y-4" onSubmit={performLogin}>
                <input
                  className="w-full rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-white placeholder:text-slate-500 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500/20"
                  type="text"
                  name="username"
                  placeholder="Username"
                />
                <input
                  className="w-full rounded-3xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-white placeholder:text-slate-500 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-500/20"
                  type="password"
                  name="password"
                  placeholder="Password"
                />
                {error && (
                  <p className="flex items-start gap-2 rounded-3xl border border-amber-400/30 bg-amber-400/5 px-4 py-3 text-sm text-amber-200">
                    <span className="mt-0.5">⚠️</span>
                    <span>{error.name === "InvalidParameterException" ? "Username not valid." : error.message}</span>
                  </p>
                )}
                <button
                  className="inline-flex w-full justify-center rounded-3xl bg-gradient-to-r from-slate-800 to-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/30 transition hover:-translate-y-0.5 hover:bg-slate-800"
                  type="submit"
                  disabled={loading}
                >
                  Sign in
                </button>
              </FormContainer>
              <div className="mt-6 text-center text-sm text-slate-400">
                <button className="font-semibold text-slate-100 hover:text-white" onClick={navigateRequest}>
                  Forgot your password?
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
