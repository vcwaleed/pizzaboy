import { MaterialIcon } from "@/components/ui/material-icon";

export function HeaderSection() {
  return (
    <header className="sticky top-0 z-50 bg-[#f8f6f6]/95 px-4 pb-2 pt-4 backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center rounded-full bg-[#ee2b2b] p-2 text-white">
            <MaterialIcon name="local_pizza" className="text-xl" />
          </div>
          <div>
            <h1 className="text-[1.9rem] font-bold leading-none">Pizzboy</h1>
            <div className="flex items-center gap-1">
              <MaterialIcon name="location_on" className="text-base text-[#ee2b2b]" />
              <p className="text-[0.82rem] text-slate-500">DHA, Lahore</p>
            </div>
          </div>
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm"
        >
          <MaterialIcon name="notifications" className="text-xl text-slate-600" />
        </button>
      </div>

      <label className="flex h-12 items-center rounded-xl border border-slate-100 bg-white px-4 shadow-sm">
        <MaterialIcon name="search" className="mr-2 text-xl text-slate-400" />
        <input
          type="text"
          placeholder="Search for pizzas, sides and more"
          className="w-full border-none bg-transparent text-[1rem] placeholder:text-slate-400 focus:outline-none"
        />
        <MaterialIcon name="tune" className="text-xl text-[#ee2b2b]" />
      </label>
    </header>
  );
}
