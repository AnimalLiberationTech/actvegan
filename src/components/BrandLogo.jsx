import { brandAssets } from "../brand";

function BrandLogo({ className = "", size = "sm" }) {
  const { logo } = brandAssets;
  const sizeClass = size === "lg" ? "size-20 sm:size-24" : "size-9";
  const logoWidth = size === "lg" ? logo.position.width.lg : logo.position.width.sm;

  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden rounded-xl ${sizeClass} ${className}`}
      style={{ backgroundColor: logo.bg }}
    >
      <img
        src={logo.src}
        alt={logo.alt}
        width="100"
        height="100"
        className="absolute left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 object-cover"
        style={{
          top: logo.position.top,
          width: logoWidth,
        }}
      />
    </span>
  );
}

export default BrandLogo;
