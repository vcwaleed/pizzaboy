import { BackgroundPattern } from "@/components/login/background-pattern";
import { LoginCard } from "@/components/login/login-card";

export default function LoginPage() {
  return (
    <div className="relative flex min-h-[max(884px,100dvh)] items-center justify-center bg-[#f8f6f6] p-4">
      <BackgroundPattern />
      <LoginCard />
    </div>
  );
}
