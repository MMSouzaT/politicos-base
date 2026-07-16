import { ReactNode } from "react";

export function Container({
  children,
  className = "",
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  size?: "default" | "wide";
}) {
  const maxWidth = size === "wide" ? "max-w-7xl" : "max-w-6xl";
  return (
    <div className={`mx-auto w-full ${maxWidth} px-5 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
