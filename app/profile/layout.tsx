import Link from "next/link";
import { ChevronRight, UserRound } from "lucide-react";
import ProfileNav from "./ProfileNav";

// Shared by /profile (Settings) and /profile/addresses:
// the green header and the sidebar stay, only the right side changes
const ProfileLayout = ({ children }: LayoutProps<"/profile">) => {
  return (
    <main className="min-h-screen bg-gray-50/60">
      <section className="relative overflow-hidden bg-linear-to-br from-primary-600 via-primary-500 to-primary-400 text-white">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[10%] size-72 rounded-full bg-white/10 blur-3xl"
        />
        <div className="relative container mx-auto px-4 py-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-sm"
          >
            <Link
              href="/"
              className="text-white/70 transition-colors hover:text-white"
            >
              Home
            </Link>
            <ChevronRight
              className="size-3.5 text-white/50"
              aria-hidden="true"
            />
            <span className="font-medium">My Account</span>
          </nav>
          <div className="flex items-center gap-4">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-white/20 shadow-lg ring-1 ring-white/30 backdrop-blur-sm">
              <UserRound className="size-7" aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-3xl font-bold">My Account</h1>
              <p className="text-white/80">
                Manage your addresses and account settings
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto grid items-start gap-6 px-4 py-8 lg:grid-cols-[16rem_1fr]">
        <ProfileNav />
        <div className="min-w-0">{children}</div>
      </div>
    </main>
  );
};

export default ProfileLayout;
