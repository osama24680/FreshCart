import { Suspense } from "react";
import type { Metadata } from "next";
import { privatePage } from "@/app/seo";
import { connection } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/next-auth/authOptions";
import Loading from "../_components/Loading/Loading";
import PasswordForm from "./PasswordForm";
import ProfileForm from "./ProfileForm";

export const metadata: Metadata = {
  title: "Account Settings | FreshCart",
  ...privatePage,
};

const RenderDesign = async () => {
  // The session is per user and per request: never prerender it
  await connection();
  const session = await getServerSession(authOptions);
  const user = session?.user;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Account Settings</h2>
        <p className="text-sm text-gray-500">
          Update your profile information and change your password
        </p>
      </div>

      <ProfileForm
        name={user?.name ?? ""}
        email={user?.email ?? ""}
        userId={user?.id ?? ""}
      />
      <PasswordForm />
    </div>
  );
};

const SettingsPage = () => {
  return (
    <Suspense fallback={<Loading label="Loading your account" />}>
      <RenderDesign />
    </Suspense>
  );
};

export default SettingsPage;
