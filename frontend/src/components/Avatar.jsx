import { User } from "lucide-react";
import { useState } from "react";

const Avatar = ({ src, name, size = "md", className = "" }) => {
  const [imgError, setImgError] = useState(false);

  const sizeClasses = {
    xs: "w-6 h-6 text-xs",
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-12 h-12 text-lg",
    xl: "w-16 h-16 text-xl",
    "2xl": "w-20 h-20 text-2xl",
    "3xl": "w-24 h-24 text-3xl",
    "4xl": "w-32 h-32 text-4xl",
  };

  // Get initials from name
  const getInitials = (n) => {
    if (!n) return "";
    const parts = n.trim().split(" ");
    if (parts.length === 1) {
      return parts[0].charAt(0).toUpperCase();
    }
    return (
      parts[0].charAt(0).toUpperCase() +
      parts[parts.length - 1].charAt(0).toUpperCase()
    );
  };

  // Generate a consistent color based on the name
  const getColorFromName = (n) => {
    if (!n) return "from-violet-500 to-purple-600";

    const colors = [
      "from-violet-500 to-purple-600",
      "from-blue-500 to-cyan-600",
      "from-green-500 to-emerald-600",
      "from-orange-500 to-red-600",
      "from-pink-500 to-rose-600",
      "from-indigo-500 to-blue-600",
      "from-teal-500 to-green-600",
      "from-amber-500 to-orange-600",
    ];

    let hash = 0;
    for (let i = 0; i < n.length; i++) {
      hash = n.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  const initials = getInitials(name);
  const gradient = getColorFromName(name);
  const hasImage = src && src !== "https://via.placeholder.com/40" && src.trim() !== "";

  return (
    <div className={`relative flex-shrink-0 ${sizeClasses[size] || sizeClasses.md} ${className}`}>
      {hasImage && !imgError ? (
        <img
          src={src}
          alt={name || "User avatar"}
          className="w-full h-full rounded-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <div
          className={`w-full h-full rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center font-bold text-white shadow-sm overflow-hidden`}
        >
          {initials || (
            <User
              size={
                size === "xs"
                  ? 12
                  : size === "sm"
                    ? 16
                    : size === "md"
                      ? 20
                      : size === "lg"
                        ? 24
                        : 32
              }
            />
          )}
        </div>
      )}
    </div>
  );
};

export default Avatar;
