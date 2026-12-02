export function VegDot({ veg }: { veg: boolean }) {
  return (
    <span
      title={veg ? "Vegetarian" : "Non-vegetarian"}
      className={`inline-flex h-4 w-4 items-center justify-center rounded-[4px] border-2 ${
        veg ? "border-basil" : "border-brand"
      } bg-white`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${veg ? "bg-basil" : "bg-brand"}`} />
    </span>
  );
}
