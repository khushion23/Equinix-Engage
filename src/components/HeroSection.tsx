import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";

/* =========================
   Network Visualization
========================= */

const NetworkVisualization = () => {
  const nodes = [
    { cx: 150, cy: 100, r: 6 },
    { cx: 280, cy: 60, r: 4 },
    { cx: 350, cy: 180, r: 8 },
    { cx: 200, cy: 250, r: 5 },
    { cx: 100, cy: 200, r: 4 },
    { cx: 320, cy: 300, r: 6 },
    { cx: 250, cy: 150, r: 7 },
    { cx: 400, cy: 100, r: 5 },
    { cx: 180, cy: 350, r: 4 },
    { cx: 350, cy: 350, r: 6 },
  ];

  const lines: [number, number][] = [
    [0, 1],
    [0, 6],
    [1, 7],
    [2, 6],
    [2, 7],
    [3, 4],
    [3, 6],
    [4, 0],
    [5, 2],
    [5, 9],
    [8, 3],
    [8, 9],
    [6, 5],
  ];

  return (
    <div className="relative w-full max-w-[500px] h-[250px] sm:h-[350px] md:h-[450px] animate-float mx-auto">
      <svg viewBox="0 0 500 450" className="w-full h-full">
        {lines.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={nodes[a].cx}
            y1={nodes[a].cy}
            x2={nodes[b].cx}
            y2={nodes[b].cy}
            stroke="url(#lineGrad)"
            strokeWidth="0.8"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.4 }}
            transition={{
              duration: 2,
              delay: i * 0.15,
              repeat: Infinity,
              repeatType: "reverse",
              repeatDelay: 3,
            }}
          />
        ))}

        {nodes.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.cx}
            cy={n.cy}
            r={n.r}
            fill="url(#nodeGrad)"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0.4, 0.8, 0.4], scale: 1 }}
            transition={{
              duration: 3,
              delay: i * 0.2,
              repeat: Infinity,
            }}
          />
        ))}

        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#81448A" />
            <stop offset="100%" stopColor="#3D85C6" />
          </linearGradient>
          <radialGradient id="nodeGrad">
            <stop offset="0%" stopColor="#81448A" />
            <stop offset="100%" stopColor="#3D85C6" stopOpacity="0.3" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
};

/* =========================
   Hero Section
========================= */

const HeroSection = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 animate-gradient"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, rgba(129,68,138,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 20%, rgba(61,133,198,0.1) 0%, transparent 50%)",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="pl-6 md:pl-16">
            <p className="text-xs uppercase tracking-[0.3em] text-white/80 mb-4 font-medium">
              An Exclusive Invite-Only Experience
            </p>
            <h1 className="font-display text-6xl md:text-8xl font-bold mb-2 tracking-tight drop-shadow-lg">
              <span className="whitespace-nowrap">
                <span className="bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 text-transparent bg-clip-text">Equinix </span>
                <span className="bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 text-transparent bg-clip-text">Engage</span>
              </span>
            </h1>
            <div className="mt-8 mb-6">
              <span className="text-lg text-white/60">Connected Intelligence:</span>
              <br />
              <span className="text-lg text-white/50">Where Innovation Meets Secure Hybrid Multi-Cloud Networks</span>
            </div>
            <div className="flex gap-6 text-sm text-white/80 mb-8 mt-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="text-lg md:text-xl font-semibold">26 February 2026</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span className="text-lg md:text-xl font-semibold">6:00 PM Onwards</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-lg md:text-xl font-semibold">Mumbai</span>
              </div>
            </div>
            <a
              href="#register"
              className="mt-6 inline-block px-4 py-1.5 rounded-full font-bold text-white bg-gradient-to-r from-purple-600 to-blue-500 shadow-md transition-all duration-200 hover:from-purple-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 text-base tracking-wide"
              style={{ letterSpacing: '0.05em' }}
            >
              CONFIRM YOUR PRESENCE
            </a>
          </div>

          {/* Right Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="hidden lg:flex items-center justify-center"
          >
            <NetworkVisualization />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
