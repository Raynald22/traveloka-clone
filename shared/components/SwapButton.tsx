import Image from "next/image";
import React, { useState } from "react";

type SwapButtonProps = {
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  size?: number;
  ariaLabel?: string;
};

export default function SwapButton({
  onClick,
  disabled = false,
  size = 24,
}: SwapButtonProps) {
  const [rotation, setRotation] = useState(0);
  const [swapped, setSwapped] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    setRotation((prev) => prev + (swapped ? -180 : 180));
    setSwapped(swapped ? false : true);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      style={{
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        background: "transparent",
        border: "none",
        padding: 1,
      }}
    >
      <div
        style={{
          backgroundColor: "rgb(1, 148, 243)",
          width: size,
          height: size,
          borderRadius: "9999px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `rotate(${rotation}deg)`,
          transition: "transform 0.25s ease",
        }}
      >
        <Image
          src="https://d1785e74lyxkqq.cloudfront.net/_next/static/v4.6.0/6/66e230816606090f7d6d285532c0b70a.svg"
          width={size}
          height={size}
          alt=""
          draggable={false}
          className="rotate-90"
        />
      </div>
    </button>
  );
}

{/* USAGE:
  
<SwapButton
  onClick={() => {
    console.log("swap clicked");
  }}
/>

-custom size
<SwapButton size={32} />

-disabled
<SwapButton disabled /> 
*/}
