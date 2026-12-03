export default function FeatureCard({
  icon: Icon,
  title,
  description,
  outlined,
}) {
  return (
    <div
      className={`h-[154px] w-full rounded-[22px] flex flex-col items-center justify-center text-center px-3 py-4 ${
        outlined
          ? "bg-white border border-[#A9DCE7]"
          : "bg-[#EFFBFD] border border-transparent"
      }`}
    >
      {/* ICON */}
      <div className="w-[46px] h-[46px] rounded-full bg-[#E5F7FA] flex items-center justify-center mb-3">
        <Icon
          size={19}
          strokeWidth={2}
          className="text-[#36B2CC]"
        />
      </div>

      {/* TITLE */}
      <h3 className="text-[11px] font-semibold text-[#172D43] mb-1">
        {title}
      </h3>

      {/* DESCRIPTION */}
      <p className="text-[9px] leading-[1.4] text-[#A0A8AD] max-w-[145px]">
        {description}
      </p>
    </div>
  );
}