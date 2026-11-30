import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function InspectorEasterEgg() {
  const [visible, setVisible] = useState(false);

  const popupRef = useRef(null);
  const audioRef = useRef(null);
  const emojiRef = useRef(null);
  const titleRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);
  const borderRef = useRef(null);

  const isAnimating = useRef(false);
  const timelineRef = useRef(null);

  // Show popup + play music
  const showPopup = () => {
    if (isAnimating.current) return;

    isAnimating.current = true;
    setVisible(true);

    if (audioRef.current) {
      audioRef.current.currentTime = 0;

      audioRef.current.play().catch(() => {
        console.log("Browser blocked autoplay.");
      });
    }
  };

  // Detect inspector shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toUpperCase();

      if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && ["I", "J", "C"].includes(key))
      ) {
        e.preventDefault();
        showPopup();
      }
    };

    const handleContextMenu = (e) => {
      e.preventDefault();
      showPopup();
    };

    window.addEventListener("keydown", handleKeyDown, true);
    window.addEventListener("contextmenu", handleContextMenu);

    return () => {
      window.removeEventListener("keydown", handleKeyDown, true);
      window.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);

  // Premium GSAP animation
  useEffect(() => {
    if (!visible || !popupRef.current) return;

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating.current = false;
      },
    });

    timelineRef.current = tl;

    // Main popup entrance
    tl.fromTo(
      popupRef.current,
      {
        opacity: 0,
        scale: 0.5,
        rotationX: 25,
        y: 100,
      },
      {
        opacity: 1,
        scale: 1,
        rotationX: 0,
        y: 0,
        duration: 0.8,
        ease: "elastic.out(1, 0.65)",
      },
    );

    // Emoji funny entrance
    tl.fromTo(
      emojiRef.current,
      {
        opacity: 0,
        scale: 0,
        rotation: -180,
      },
      {
        opacity: 1,
        scale: 1,
        rotation: 0,
        duration: 0.6,
        ease: "back.out(2.5)",
      },
      "-=0.4",
    );

    // Heading entrance
    tl.fromTo(
      titleRef.current,
      {
        opacity: 0,
        y: 25,
        scale: 0.7,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        ease: "back.out(2)",
      },
      "-=0.3",
    );

    // Text stagger
    tl.fromTo(
      textRef.current,
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power3.out",
      },
      "-=0.2",
    );

    // Button entrance
    tl.fromTo(
      buttonRef.current,
      {
        opacity: 0,
        scale: 0.5,
        y: 15,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.5,
        ease: "back.out(2)",
      },
      "-=0.2",
    );

    // Border glow
    gsap.to(borderRef.current, {
      boxShadow: [
        "0 0 15px rgba(212,175,55,0.15)",
        "0 0 45px rgba(212,175,55,0.45)",
        "0 0 15px rgba(212,175,55,0.15)",
      ],
      duration: 2,
      repeat: -1,
      ease: "sine.inOut",
    });

    // Emoji continuous funny movement
    gsap.to(emojiRef.current, {
      y: -8,
      rotation: 8,
      duration: 0.7,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, [visible]);

  // Close popup + stop music
  const closePopup = () => {
    if (!popupRef.current || isAnimating.current) return;

    isAnimating.current = true;

    timelineRef.current?.kill();

    gsap.killTweensOf([popupRef.current, emojiRef.current, borderRef.current]);

    gsap.to(popupRef.current, {
      opacity: 0,
      scale: 0.6,
      rotationX: -20,
      y: 60,
      duration: 0.4,
      ease: "back.in(1.7)",
      onComplete: () => {
        audioRef.current?.pause();

        if (audioRef.current) {
          audioRef.current.currentTime = 0;
        }

        setVisible(false);
        isAnimating.current = false;
      },
    });
  };

  return (
    <>
      {/* Funny Sound */}
      <audio ref={audioRef} src="/funny2.mp3" preload="auto" />

      {visible && (
        <div className="pointer-events-none fixed inset-0 z-[99999] flex items-center justify-center bg-transparent px-4">
          {/* Main Popup */}
          <div
            ref={popupRef}
            className="pointer-events-auto relative w-full max-w-md rounded-2xl border border-[#D4AF37]/50 bg-transparent p-8 text-center backdrop-blur-[9px]"
            style={{
              transformPerspective: 1000,
              boxShadow: "0 0 20px rgba(212,175,55,0.15)",
            }}
          >
            {/* Animated Border Glow */}
            <div
              ref={borderRef}
              className="pointer-events-none absolute inset-0 rounded-2xl"
            />

            {/* Emoji */}
            <div
              ref={emojiRef}
              className="relative z-10 mb-5 inline-block text-6xl"
            >
              👀
            </div>

            {/* Heading */}
            <h2
              ref={titleRef}
              className="relative z-10 mb-3 text-3xl font-extrabold text-[#D4AF37]"
            >
              Google Ka CEO Banega Kya? 😂
            </h2>

            {/* Description */}
            <p
              ref={textRef}
              className="relative z-10 mb-7 text-base leading-relaxed text-white"
            >
              Beta, itna dimaag padhai mein lagaya hota toh Google mein hota! 😂
              <br />
             </p>

            {/* Button */}
            <button
              ref={buttonRef}
              onClick={closePopup}
              className="relative z-10 rounded-full border border-[#D4AF37] bg-[#D4AF37]/10 px-8 py-3 font-semibold text-[#D4AF37] transition-all duration-300 hover:scale-105 hover:bg-[#D4AF37] hover:text-black"
            >
              Bhagwan kasam, ab nahi dekhunga! 😂
            </button>

            {/* Footer */}
            <div className="relative z-10 mt-6 font-mono text-xs text-gray-400 cursor-pointer">
              Crafted by Mantu Kushwaha
            </div>
          </div>
        </div>
      )}
    </>
  );
}
