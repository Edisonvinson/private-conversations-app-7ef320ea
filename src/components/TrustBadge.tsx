import React from "react";
import { LockIcon } from "./icons/LockIcon";

interface TrustBadgeProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export const TrustBadge: React.FC<TrustBadgeProps> = ({
  icon,
  title,
  description,
  className = "",
}) => {
  return (
    <div className={`flex flex-col items-center text-center p-6 ${className}`}>
      <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center text-primary mb-4">
        {icon}
      </div>
      <h3 className="font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
};
