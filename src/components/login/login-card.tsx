import { LoginForm } from "./login-form";
import { MaterialIcon } from "./material-icon";

export function LoginCard() {
  return (
    <div className="w-full max-w-[480px] overflow-hidden rounded-[2.25rem] border border-slate-200 bg-white shadow-[0_12px_30px_rgba(17,24,39,0.08)]">
      <div className="flex flex-col items-center px-6 pb-6 pt-10">
        <div className="mb-5 rounded-full bg-[#fee9ea] p-6">
          <MaterialIcon name="local_pizza" className="text-[2.8rem] text-[#ee2b2b]" />
        </div>
        <h1 className="text-5xl font-bold leading-none tracking-tight text-slate-900">Pizzboy</h1>
        <p className="mt-3 max-w-[350px] text-center text-lg leading-relaxed text-slate-500">
          Fresh slices delivered to your doorstep. Login to start your order.
        </p>
      </div>

      <LoginForm />

      <div className="border-t border-slate-200 bg-slate-50 px-6 py-7 text-center">
        <p className="text-[1.05rem] text-slate-600">
          {"Don't have an account? "}
          <a href="#" className="font-bold text-[#ee2b2b] hover:underline">
            Sign up now
          </a>
        </p>
      </div>
    </div>
  );
}
