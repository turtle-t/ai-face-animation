"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Howl } from "howler";
import Particles from "react-tsparticles";

export default function LandingPage() {
  const [phase, setPhase] = useState<"boot" | "wake" | "idle">("boot");
  const [blink, setBlink] = useState(false);
  const [talking, setTalking] = useState(false);
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
  
  const leftEyeRef = useRef<HTMLDivElement>(null);
  const rightEyeRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const menuOpacity = useTransform(scrollYProgress, [0.2, 0.5], [0, 1]);
  const textBlend = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);

  // ---- Cursor following effect ----
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!leftEyeRef.current || !rightEyeRef.current) return;

      const eyes = [leftEyeRef.current, rightEyeRef.current];
      
      eyes.forEach((eye) => {
        const eyeRect = eye.getBoundingClientRect();
        const eyeCenterX = eyeRect.left + eyeRect.width / 2;
        const eyeCenterY = eyeRect.top + eyeRect.height / 2;
        
        const angle = Math.atan2(e.clientY - eyeCenterY, e.clientX - eyeCenterX);
        const distance = Math.min(8, Math.hypot(e.clientX - eyeCenterX, e.clientY - eyeCenterY) / 30);
        
        const moveX = Math.cos(angle) * distance;
        const moveY = Math.sin(angle) * distance;
        
        eye.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // ---- boot → wake sequence ----
  useEffect(() => {
    const bootTimer = setTimeout(() => setPhase("wake"), 1500);
    const wakeTimer = setTimeout(() => {
      // Simulate greeting sound
      setTalking(true);
      setTimeout(() => setTalking(false), 2000);
      setPhase("idle");
    }, 3000);
    return () => {
      clearTimeout(bootTimer);
      clearTimeout(wakeTimer);
    };
  }, []);

  // ---- blinking ----
  useEffect(() => {
    const blinkTimer = setInterval(() => {
      setBlink(true);
      setTimeout(() => setBlink(false), 100);
    }, 3500);
    return () => clearInterval(blinkTimer);
  }, []);

  return (
    <main className="min-h-[200vh] bg-black text-white overflow-x-hidden relative">
      {/* Enhanced glowing particle background */}
      <Particles
        className="absolute inset-0 -z-10"
        options={{
          background: { color: { value: "#000000" } },
          particles: {
            number: { value: 80 },
            color: { value: ["#00ffff", "#ff00ff", "#ffff00"] },
            opacity: { value: 0.4 },
            size: { value: { min: 2, max: 4 } },
            move: { 
              enable: true, 
              speed: 1.2,
              outModes: { default: "bounce" }
            },
            links: {
              enable: true,
              color: "#00ffff",
              opacity: 0.3,
              distance: 200
            }
          },
        }}
      />

      {/* Phase 1 – boot screen */}
      {phase === "boot" && (
        <motion.div
          className="fixed inset-0 bg-black flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center">
            <motion.p 
              className="text-cyan-400 font-mono text-3xl mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              SYSTEM BOOT
            </motion.p>
            <motion.p 
              className="text-gray-400 font-mono text-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Initializing neural network...
            </motion.p>
            <motion.div 
              className="w-64 h-2 bg-gray-700 rounded-full mt-6 mx-auto overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <motion.div 
                className="h-full bg-cyan-400 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, delay: 1 }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Phase 2+ – face + scroll transition */}
      {phase !== "boot" && (
        <motion.section
          style={{ opacity }}
          className="h-screen flex flex-col items-center justify-center relative"
        >
          {/* Face container */}
          <div className="relative mb-20">
            {/* Square eyes container */}
            <div className="relative flex items-center justify-center">
              <motion.div
                ref={leftEyeRef}
                className={`w-20 h-20 bg-gradient-to-br from-cyan-200 to-cyan-400 shadow-[0_0_30px_#00ffff,0_0_60px_#00ffff33] mx-12 ${
                  blink ? "scale-y-0" : ""
                }`}
                style={{ borderRadius: "20%" }}
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 3, -3, 0]
                }}
                transition={{ 
                  y: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  },
                  rotate: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
              />
              <motion.div
                ref={rightEyeRef}
                className={`w-20 h-20 bg-gradient-to-br from-cyan-200 to-cyan-400 shadow-[0_0_30px_#00ffff,0_0_60px_#00ffff33] mx-12 ${
                  blink ? "scale-y-0" : ""
                }`}
                style={{ borderRadius: "20%" }}
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, -3, 3, 0]
                }}
                transition={{ 
                  y: {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  },
                  rotate: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
              />
              
              {/* Happy mouth animation */}
              <motion.div
                className="absolute bottom-[-60px] w-28 h-10 bg-gradient-to-r from-cyan-100 to-cyan-300 shadow-[0_0_25px_#00ffff,0_0_50px_#00ffff33]"
                style={{ borderRadius: "0 0 25px 25px" }}
                animate={{
                  scaleY: talking ? [1, 0.7, 1.3, 0.8, 1] : [1, 1.2, 1],
                  width: talking ? ["7rem", "8rem", "6.5rem", "8rem", "7rem"] : "7rem",
                  borderRadius: talking ? 
                    ["0 0 25px 25px", "0 0 20px 20px", "0 0 30px 30px", "0 0 22px 22px", "0 0 25px 25px"] : 
                    ["0 0 25px 25px", "0 0 28px 28px", "0 0 25px 25px"]
                }}
                transition={{
                  repeat: Infinity,
                  duration: talking ? 0.6 : 4,
                  ease: "easeInOut",
                }}
              />
            </div>

            {/* Happy floating elements around eyes */}
            <motion.div
              className="absolute -top-2 left-8 w-4 h-4 bg-cyan-400 rounded-full opacity-70"
              animate={{
                y: [0, -12, 0],
                scale: [1, 1.4, 1]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute -top-2 right-8 w-3 h-3 bg-purple-400 rounded-full opacity-70"
              animate={{
                y: [0, -15, 0],
                scale: [1, 1.5, 1]
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.7
              }}
            />
            <motion.div
              className="absolute bottom-[-80px] left-16 w-5 h-5 bg-cyan-300 rounded-full opacity-60"
              animate={{
                y: [0, 10, 0],
                scale: [1, 1.3, 1]
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.3
              }}
            />
          </div>

          {/* Text section shifted down */}
          <motion.div className="text-center space-y-8 mt-12">
            <motion.p 
              className="text-2xl text-gray-300 font-light"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              {phase === "wake"
                ? "Activating vision sensors …"
                : "Hi, I'm your AI assistant"}
            </motion.p>
            
            {phase === "idle" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="space-y-4"
              >
                <motion.div
                  animate={{
                    y: [0, -15, 0]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="text-5xl text-cyan-400"
                >
                  ↓
                </motion.div>
              </motion.div>
            )}
          </motion.div>

          {/* Blending text effect at bottom of first section */}
          <motion.div 
            className="absolute bottom-16 left-0 right-0 text-center"
            style={{ opacity: textBlend }}
          >
            <p className="text-lg text-gray-500 font-mono">
              Entering interactive mode...
            </p>
          </motion.div>
        </motion.section>
      )}

      {/* Enhanced bottom menu */}
      <motion.section
        style={{ opacity: menuOpacity }}
        className="min-h-screen flex flex-col items-center justify-center gap-10 px-4"
      >
        <motion.h2 
          className="text-5xl font-bold mb-10 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Explore AI Projects
          </span>
        </motion.h2>
        
        <div className="grid gap-8 w-full max-w-2xl">
          {[
            { 
              emoji: "🎙️", 
              title: "AI Mock Interview", 
              description: "Practice interviews with AI-powered feedback and analysis",
              href: "/mock-interview",
              color: "from-cyan-500 to-blue-500"
            },
            { 
              emoji: "👨‍⚕️", 
              title: "AI Doctor", 
              description: "Get preliminary health assessments and medical guidance",
              href: "/ai-doctor",
              color: "from-green-500 to-emerald-500"
            },
            { 
              emoji: "📸", 
              title: "AI Photo Booth", 
              description: "Capture and save your interview moments as memories",
              href: "/photo-booth",
              color: "from-purple-500 to-pink-500"
            }
          ].map((project, index) => (
            <motion.a
              key={project.title}
              href={project.href}
              className="group p-8 rounded-3xl bg-gradient-to-r bg-gray-900/80 hover:bg-gray-800/90 border-2 border-gray-700 hover:border-cyan-400/40 transition-all duration-300 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.03,
                y: -8
              }}
            >
              <div className="flex items-center gap-6">
                <div className={`text-4xl p-4 rounded-2xl bg-gradient-to-r ${project.color} shadow-lg`}>
                  {project.emoji}
                </div>
                <div className="text-left">
                  <h3 className="text-2xl font-semibold text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-lg mt-2">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Project workflow explanation */}
        <motion.div 
          className="mt-12 max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-cyan-400 mb-6">
            🚀 Complete AI Experience
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div className="bg-gray-800/50 p-4 rounded-xl border border-cyan-400/20">
              <div className="text-cyan-400 font-bold mb-2">1. Interview</div>
              <p className="text-gray-300">Practice with AI Mock Interview to get real-time feedback</p>
            </div>
            <div className="bg-gray-800/50 p-4 rounded-xl border border-green-400/20">
              <div className="text-green-400 font-bold mb-2">2. Health Check</div>
              <p className="text-gray-300">Get wellness insights with AI Doctor for stress assessment</p>
            </div>
            <div className="bg-gray-800/50 p-4 rounded-xl border border-purple-400/20">
              <div className="text-purple-400 font-bold mb-2">3. Memory</div>
              <p className="text-gray-300">Capture the moment with AI Photo Booth as keepsake</p>
            </div>
          </div>
        </motion.div>

        {/* Footer text with blend effect */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <p className="text-gray-500 text-lg font-mono">
            Built with advanced neural networks
          </p>
          <motion.p 
            className="text-sm text-gray-600 mt-3"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            System Online • Ready to Assist
          </motion.p>
        </motion.div>
      </motion.section>
    </main>
  );
}