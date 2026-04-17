import logo from "@/assets/logo.jpeg";
import { Link } from "react-router-dom";

const Logo = ({ variant = "default" }: { variant?: "default" | "footer" }) => {
  const textColor = variant === "footer" ? "text-cta-foreground" : "text-foreground";
  return (
    <Link to="/" className="flex items-center gap-2">
      <img src={logo} alt="DeePeace Agency logo" width={36} height={36} className="w-9 h-9 rounded-lg object-cover bg-white" />
      <span className={`text-lg font-semibold ${textColor}`}>
        Dee<span className="text-primary">Peace</span>
      </span>
    </Link>
  );
};

export default Logo;
