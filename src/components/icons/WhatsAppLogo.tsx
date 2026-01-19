import React from "react";

interface WhatsAppLogoProps {
  className?: string;
}

export const WhatsAppLogo: React.FC<WhatsAppLogoProps> = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M24 4C12.954 4 4 12.954 4 24C4 27.89 5.088 31.53 7.016 34.616L4.256 44L13.912 41.32C16.872 43.024 20.328 44 24 44C35.046 44 44 35.046 44 24C44 12.954 35.046 4 24 4Z"
      fill="url(#whatsapp_gradient)"
    />
    <path
      d="M34.4 28.4C33.8 28.1 31.1 26.8 30.6 26.6C30.1 26.4 29.7 26.3 29.3 26.9C28.9 27.5 27.9 28.7 27.5 29.1C27.2 29.5 26.8 29.6 26.2 29.3C25.6 29 23.8 28.4 21.7 26.5C20.1 25 19 23.2 18.6 22.6C18.3 22 18.6 21.7 18.9 21.4C19.2 21.1 19.5 20.7 19.8 20.3C20.1 20 20.2 19.7 20.4 19.3C20.6 18.9 20.5 18.5 20.3 18.2C20.1 17.9 19 15.2 18.6 14C18.2 12.8 17.7 13 17.4 13H16.4C16 13 15.3 13.2 14.8 13.8C14.3 14.4 12.9 15.7 12.9 18.4C12.9 21.1 14.8 23.7 15.1 24.1C15.4 24.5 19 30.1 24.5 32.4C26.1 33.1 27.4 33.5 28.4 33.8C30 34.3 31.5 34.2 32.6 34C33.9 33.8 36.1 32.5 36.5 31.1C36.9 29.7 36.9 28.5 36.7 28.2C36.5 28 36.1 27.9 35.5 27.6C35 27.3 35 27.7 34.4 28.4Z"
      fill="white"
    />
    <defs>
      <linearGradient
        id="whatsapp_gradient"
        x1="24"
        y1="4"
        x2="24"
        y2="44"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="hsl(142 70% 50%)" />
        <stop offset="1" stopColor="hsl(168 76% 36%)" />
      </linearGradient>
    </defs>
  </svg>
);
