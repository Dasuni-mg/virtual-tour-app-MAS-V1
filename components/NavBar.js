import { Auth } from "../lib/localAmplify";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";

export default function NavBar({ admin }) {
  const router = useRouter();

  async function logout() {
    await Auth.signOut();
    router.push("/login");
  }

  return (
    <aside className="hidden md:flex min-h-screen w-64 flex-col border-r border-white/10 bg-[#08090f] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
      <div className="flex items-center justify-center">
        <Image
          src="/MAS.png"
          alt="MAS Logo"
          width={140}
          height={80}
          objectFit="contain"
        />
      </div>
      <div className="mt-10 space-y-3">
        <Link href="/" passHref>
          <a className="group flex items-center gap-3 rounded-[1.75rem] border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/10 hover:text-white">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-slate-100">D</span>
            <span>Dashboard</span>
          </a>
        </Link>
        {admin && (
          <Link href="/users" passHref>
            <a className="group flex items-center gap-3 rounded-[1.75rem] border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/10 hover:text-white">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-slate-100">U</span>
              <span>User Management</span>
            </a>
          </Link>
        )}
        {admin && (
          <Link href="/analytics" passHref>
            <a className="group flex items-center gap-3 rounded-[1.75rem] border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/10 hover:text-white">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-slate-100">A</span>
              <span>Analytics</span>
            </a>
          </Link>
        )}
        <Link href="/tours" passHref>
          <a className="group flex items-center gap-3 rounded-[1.75rem] border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/10 hover:text-white">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-slate-100">T</span>
            <span>Virtual Tours</span>
          </a>
        </Link>
        <Link href="/guide" passHref>
          <a className="group flex items-center gap-3 rounded-[1.75rem] border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-white/20 hover:bg-white/10 hover:text-white">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-slate-100">G</span>
            <span>User Guide</span>
          </a>
        </Link>
      </div>
      <div className="mt-auto border-t border-white/10 pt-6">
        <button
          onClick={logout}
          className="flex w-full items-center justify-center rounded-[1.75rem] border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
