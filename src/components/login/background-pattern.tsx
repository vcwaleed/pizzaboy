import { MaterialIcon } from "./material-icon";

export function BackgroundPattern() {
  return (
    <div className="pointer-events-none fixed left-0 top-0 -z-10 h-full w-full select-none overflow-hidden opacity-[0.03]">
      <div className="absolute left-10 top-10 -rotate-12">
        <MaterialIcon name="local_pizza" className="text-9xl" />
      </div>
      <div className="absolute bottom-20 right-10 rotate-45">
        <MaterialIcon name="local_pizza" className="text-9xl" />
      </div>
      <div className="absolute left-1/4 top-1/2 -rotate-45">
        <MaterialIcon name="local_pizza" className="text-7xl" />
      </div>
      <div className="absolute right-1/4 top-1/3 rotate-12">
        <MaterialIcon name="local_pizza" className="text-8xl" />
      </div>
    </div>
  );
}
