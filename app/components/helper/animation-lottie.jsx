"use client";
import dynamic from "next/dynamic";

// import lottie-react only on client side
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

function AnimationLottie({ animationPath }) {
  return (
    <Lottie
      animationData={animationPath}
      loop={true}
      autoplay={true}
      style={{ height: 300, width: 300 }}
    />
  );
}

export default AnimationLottie;
