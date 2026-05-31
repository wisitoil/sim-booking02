import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Flag, Zap, Clock, Trophy, ChevronRight, Star, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { simulators, difficultyLabel, difficultyColor } from "@/data";

const springGentleConfig = { type: "spring" as const, stiffness: 300, damping: 35 };
const springSnappyConfig = { type: "spring" as const, stiffness: 400, damping: 30 };

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};
const staggerItem = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: springGentleConfig },
};

const stats = [
  { icon: <Users className="w-5 h-5" />, value: "2,400+", label: "นักแข่งสมาชิก" },
  { icon: <Clock className="w-5 h-5" />, value: "18,000+", label: "ชั่วโมงการแข่ง" },
  { icon: <Trophy className="w-5 h-5" />, value: "4", label: "Simulator ระดับโปร" },
  { icon: <Star className="w-5 h-5" />, value: "4.9", label: "คะแนนความพึงพอใจ" },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* ─── NAVBAR ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4"
        style={{ background: "linear-gradient(to bottom, oklch(0.12 0.018 240 / 0.95), transparent)", backdropFilter: "blur(12px)" }}>
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={springSnappyConfig}
          className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, var(--primary), oklch(0.62 0.22 35))" }}>
            <Flag className="w-4 h-4 text-white" />
          </div>
          <span className="text-xl font-bold tracking-widest text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
            RACE<span className="text-primary">SIM</span>
          </span>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={springSnappyConfig}
          className="flex items-center gap-3">
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground hidden md:flex">เกี่ยวกับเรา</Button>
          <Button variant="ghost" className="text-muted-foreground hover:text-foreground hidden md:flex">ราคา</Button>
          <Button onClick={() => navigate("/booking")}
            className="font-bold tracking-wider px-6"
            style={{ background: "linear-gradient(135deg, oklch(0.52 0.24 15), oklch(0.48 0.22 10))", boxShadow: "0 4px 16px oklch(0.52 0.24 15 / 0.4)" }}>
            จองเลย
          </Button>
        </motion.div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-12 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.52 0.24 15 / 0.15), transparent 70%)" }} />
          <div className="absolute bottom-0 left-0 right-0 h-1/2" style={{ background: "linear-gradient(to top, oklch(0.12 0.018 240), transparent)" }} />
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: "linear-gradient(oklch(0.8 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(0.8 0 0) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        </div>

        <motion.div className="relative z-10 text-center max-w-5xl mx-auto"
          variants={staggerContainer} initial="hidden" animate="visible">
          <motion.div variants={staggerItem}>
            <Badge className="mb-6 px-4 py-1.5 text-sm font-semibold tracking-widest border"
              style={{ background: "oklch(0.52 0.24 15 / 0.15)", borderColor: "oklch(0.52 0.24 15 / 0.4)", color: "oklch(0.75 0.18 15)" }}>
              🏁 PROFESSIONAL RACING EXPERIENCE
            </Badge>
          </motion.div>

          <motion.h1 variants={staggerItem}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-6"
            style={{ fontFamily: "Orbitron, sans-serif" }}>
            <span className="block text-foreground">FEEL THE</span>
            <span className="block" style={{ background: "linear-gradient(135deg, oklch(0.65 0.24 15), oklch(0.72 0.22 35))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              SPEED
            </span>
          </motion.h1>

          <motion.p variants={staggerItem}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ fontFamily: "Rajdhani, sans-serif" }}>
            ประสบการณ์การแข่งรถระดับโปรที่สมจริงที่สุดในประเทศไทย<br />
            จองเวลาเพื่อนั่งหลังพวงมาลัย Simulator สุดไฮเทคของเราได้แล้ววันนี้
          </motion.p>

          <motion.div variants={staggerItem} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => navigate("/booking")}
              className="text-lg font-bold tracking-wider px-10 py-6 rounded-xl group"
              style={{ background: "linear-gradient(135deg, oklch(0.52 0.24 15), oklch(0.48 0.22 10))", boxShadow: "0 6px 28px oklch(0.52 0.24 15 / 0.5)" }}>
              <Calendar className="mr-2 w-5 h-5" />
              จองเวลาแข่ง
              <ChevronRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg font-bold tracking-wider px-10 py-6 rounded-xl border-2"
              style={{ borderColor: "oklch(0.55 0.24 15 / 0.5)", color: "oklch(0.75 0.18 15)" }}>
              <Zap className="mr-2 w-5 h-5" />
              ดู Simulator
            </Button>
          </motion.div>
        </motion.div>

        {/* Floating speed lines */}
        <div className="absolute bottom-10 left-0 right-0 overflow-hidden h-20 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div key={i}
              className="absolute h-px"
              style={{ width: `${80 + i * 20}px`, top: `${10 + i * 12}px`, left: `${-100 + i * 30}px`, background: `linear-gradient(90deg, transparent, oklch(0.52 0.24 15 / ${0.3 - i * 0.04}), transparent)` }}
              animate={{ x: [0, 1200] }}
              transition={{ duration: 2.5 + i * 0.4, repeat: Infinity, delay: i * 0.3, ease: "linear" }}
            />
          ))}
        </div>
      </section>

      {/* ─── STATS ─── */}
      <section className="px-6 md:px-12 py-12 border-y" style={{ borderColor: "oklch(0.3 0.02 240 / 0.5)", background: "oklch(0.14 0.02 240 / 0.8)" }}>
        <motion.div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8"
          variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={staggerItem} className="text-center">
              <div className="flex justify-center mb-2 text-primary">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-black text-foreground mb-1" style={{ fontFamily: "Orbitron, sans-serif" }}>{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ─── SIMULATORS ─── */}
      <section className="px-6 md:px-12 py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-14"
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={springGentleConfig}>
            <Badge className="mb-4 px-3 py-1 text-xs tracking-widest"
              style={{ background: "oklch(0.62 0.22 35 / 0.15)", borderColor: "oklch(0.62 0.22 35 / 0.4)", color: "oklch(0.75 0.22 35)" }}>
              SIMULATORS
            </Badge>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-foreground mb-4" style={{ fontFamily: "Orbitron, sans-serif" }}>
              เลือก <span className="text-primary">Simulator</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              เลือกประเภท Simulator ที่เหมาะกับระดับฝีมือและสไตล์การแข่งของคุณ
            </p>
          </motion.div>

          <motion.div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {simulators.map((sim) => (
              <motion.div key={sim.id} variants={staggerItem}
                whileHover={sim.available ? { y: -6, scale: 1.02 } : {}}
                transition={springSnappyConfig}
                className="relative rounded-2xl overflow-hidden border cursor-pointer group"
                style={{
                  borderColor: sim.available ? `${sim.color}40` : "oklch(0.3 0.02 240 / 0.5)",
                  background: "oklch(0.16 0.02 240)",
                  boxShadow: sim.available ? `0 8px 32px ${sim.color}20` : "none",
                  opacity: sim.available ? 1 : 0.6,
                }}
                onClick={() => sim.available && navigate(`/booking/${sim.id}`)}>
                {/* Top accent */}
                <div className="h-1 w-full" style={{ background: sim.available ? `linear-gradient(90deg, ${sim.color}, transparent)` : "oklch(0.3 0 0)" }} />

                {!sim.available && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge style={{ background: "oklch(0.3 0.02 240)", color: "oklch(0.55 0.02 240)" }} className="text-xs">เต็ม</Badge>
                  </div>
                )}

                <div className="p-6">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl mb-4"
                    style={{ background: `${sim.color}20`, border: `1px solid ${sim.color}40` }}>
                    {sim.icon}
                  </div>

                  <Badge className="mb-3 text-xs font-semibold tracking-wider"
                    style={{ background: `${sim.color}15`, borderColor: `${sim.color}40`, color: sim.color }}>
                    {sim.category}
                  </Badge>

                  <h3 className="text-xl font-bold text-foreground mb-2" style={{ fontFamily: "Orbitron, sans-serif" }}>{sim.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{sim.description}</p>

                  <div className="flex justify-between items-center mb-4">
                    <span className={`text-xs font-semibold ${difficultyColor[sim.difficulty]}`}>
                      ⚡ {difficultyLabel[sim.difficulty]}
                    </span>
                    <span className="text-xs text-muted-foreground">{sim.maxDrivers} คน/รอบ</span>
                  </div>

                  <div className="border-t pt-4" style={{ borderColor: "oklch(0.25 0.02 240)" }}>
                    <div className="flex items-end justify-between">
                      <div>
                        <span className="text-xs text-muted-foreground">ราคา/ชั่วโมง</span>
                        <div className="text-2xl font-black" style={{ fontFamily: "Orbitron, sans-serif", color: sim.color }}>
                          ฿{sim.pricePerHour.toLocaleString()}
                        </div>
                      </div>
                      {sim.available && (
                        <Button size="sm" className="font-bold tracking-wider group-hover:scale-105 transition-transform"
                          style={{ background: `${sim.color}25`, borderColor: `${sim.color}60`, color: sim.color, border: "1px solid" }}
                          onClick={(e) => { e.stopPropagation(); navigate(`/booking/${sim.id}`); }}>
                          จองเลย <ChevronRight className="ml-1 w-3 h-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="px-6 md:px-12 py-20" style={{ background: "oklch(0.14 0.02 240 / 0.6)" }}>
        <div className="max-w-6xl mx-auto">
          <motion.div className="text-center mb-14"
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={springGentleConfig}>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight text-foreground mb-4" style={{ fontFamily: "Orbitron, sans-serif" }}>
              วิธี<span className="text-primary">จอง</span>ง่ายๆ
            </h2>
          </motion.div>
          <motion.div className="grid grid-cols-1 md:grid-cols-4 gap-8"
            variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {[
              { step: "01", title: "เลือก Simulator", desc: "เลือกประเภทรถที่ต้องการแข่ง จาก F1, GT, Rally หรือ LMP1", icon: "🏎️" },
              { step: "02", title: "เลือกวัน & เวลา", desc: "ดูตารางเวลาว่างและเลือก slot ที่สะดวกสำหรับคุณ", icon: "📅" },
              { step: "03", title: "กรอกข้อมูล", desc: "กรอกชื่อ เบอร์โทร และข้อมูลนักแข่งเพื่อยืนยันการจอง", icon: "📝" },
              { step: "04", title: "ยืนยันการจอง", desc: "รับ Booking ID และ QR Code พร้อมมาเล่นตามเวลาที่นัดหมาย", icon: "✅" },
            ].map((item, i) => (
              <motion.div key={i} variants={staggerItem} className="relative text-center">
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px"
                    style={{ background: "linear-gradient(90deg, oklch(0.52 0.24 15 / 0.4), transparent)" }} />
                )}
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl mx-auto mb-4 relative z-10"
                  style={{ background: "oklch(0.52 0.24 15 / 0.15)", border: "2px solid oklch(0.52 0.24 15 / 0.4)" }}>
                  {item.icon}
                </div>
                <div className="text-xs font-black text-primary tracking-widest mb-1" style={{ fontFamily: "Orbitron, sans-serif" }}>STEP {item.step}</div>
                <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── CTA BANNER ─── */}
      <section className="px-6 md:px-12 py-20">
        <motion.div className="max-w-4xl mx-auto text-center rounded-3xl p-12 relative overflow-hidden"
          initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={springGentleConfig}
          style={{ background: "linear-gradient(135deg, oklch(0.52 0.24 15 / 0.2), oklch(0.62 0.22 35 / 0.1))", border: "1px solid oklch(0.52 0.24 15 / 0.3)" }}>
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(circle at 30% 50%, oklch(0.52 0.24 15 / 0.12), transparent 60%)" }} />
          <h2 className="text-3xl md:text-5xl font-black text-foreground mb-4 relative z-10" style={{ fontFamily: "Orbitron, sans-serif" }}>
            พร้อม<span className="text-primary">เร่งเครื่อง</span>?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 relative z-10">
            จองเวลาของคุณตอนนี้ก่อน slot จะเต็ม!
          </p>
          <Button size="lg" onClick={() => navigate("/booking")}
            className="text-lg font-bold tracking-wider px-12 py-6 rounded-xl relative z-10"
            style={{ background: "linear-gradient(135deg, oklch(0.52 0.24 15), oklch(0.48 0.22 10))", boxShadow: "0 6px 28px oklch(0.52 0.24 15 / 0.5)" }}>
            <Calendar className="mr-2 w-5 h-5" />
            จองเลยตอนนี้
          </Button>
        </motion.div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="px-6 md:px-12 py-8 border-t text-center text-sm text-muted-foreground"
        style={{ borderColor: "oklch(0.25 0.02 240 / 0.5)" }}>
        <div className="flex items-center justify-center gap-2 mb-2">
          <Flag className="w-4 h-4 text-primary" />
          <span className="font-bold tracking-widest text-foreground" style={{ fontFamily: "Orbitron, sans-serif" }}>
            RACE<span className="text-primary">SIM</span>
          </span>
        </div>
        <p>© 2026 RaceSim Pro · ระบบจองเวลา Racing Car Simulator</p>
      </footer>
    </div>
  );
}
