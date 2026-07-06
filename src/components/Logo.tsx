import logoIcon from "@/assets/logo-icon.png";
import logoFull from "@/assets/logo.png";

interface LogoProps {
  className?: string;
}

/** Standalone "S" mark, cropped from the brand logo. White chip keeps it visible in dark mode. */
export function LogoMark({ className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center justify-center bg-white rounded-md p-1 shrink-0 ${className}`}>
      <img src={logoIcon} alt="" className="w-full h-full object-contain" />
    </span>
  );
}

/** Full lockup — mark + wordmark + tagline, straight from the brand asset. */
export function LogoFull({ className = "" }: LogoProps) {
  return (
    <img
      src={logoFull}
      alt="SYNHA Technologies — Innovate. Automate. Educate."
      className={`bg-white rounded-md p-2 ${className}`}
    />
  );
}
