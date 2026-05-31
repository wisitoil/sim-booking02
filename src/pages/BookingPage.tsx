import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useParams } from "react-router-dom";
import { Flag, ChevronLeft, ChevronRight, Check, Calendar, Clock, User, Phone, Mail, Car, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { simulators, generateTimeSlots, difficultyLabel, difficultyColor, type Simulator, type TimeSlot } from "@/data";
import { toast } from "sonner";

/* ── spring presets ── */
const gentle = { type: "spring" as const, stiffness: 300, damping: 35 };
const snappy = { type: "spring" as const, stiffness: 400, damping: 30 };
const slideIn = { initial: { opacity: 0, x: 40 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -40 } };

/* ── helpers ── */
const months = ["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];
const days = ["อา","จ","อ","พ","พฤ","ศ","ส"];

function buildCalendar(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  const total = new Date(year, month + 1, 0).getDate();
  return { first, total };
}

function genBookingId() {
  return "RS-" + Math.random().toString(36).toUpperCase().slice(2, 8);
}

/* ──────────────────────────────────────────────
   STEP INDICATORS
────────────────────────────────────────────── */
const STEPS = ["เลือก Simulator", "เลือกวันเวลา", "ข้อมูลนักแข่ง", "ยืนยันการจอง"];

function StepBar({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-0 mb-10">
      {STEPS.map((label, i) => (
        <div key={i} className="flex items-center flex-1">
          <div className="flex flex-col items-center gap-1 flex-shrink-0">
            <motion.div
              animate={i < current ? { background: "oklch(0.52 0.24 15)" } : i === current ? { background: "oklch(0.52 0.24 15)" } : { background: "oklch(0.22 0.02 240)" }}
              transition={snappy}
              className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
              style={{ border: i <= current ? "2px solid oklch(0.52 0.24 15)" : "2px solid oklch(0.3 0.02 240)" }}>
              {i < current ? <Check className="w-4 h-4 text-white" /> : <span style={{ color: i === current ? "white" : "oklch(0.45 0.02 240)", fontFamily: "Orbitron, sans-serif" }}>{i + 1}</span>}
            </motion.div>
            <span className="text-xs hidden sm:block whitespace-nowrap" style={{ color: i === current ? "oklch(0.75 0.18 15)" : i < current ? "oklch(0.55 0.18 15)" : "oklch(0.45 0.02 240)" }}>{label}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div className="flex-1 h-px mx-1 mt-[-12px]" style={{ background: i < current ? "oklch(0.52 0.24 15 / 0.6)" : "oklch(0.25 0.02 240)" }} />
          )}
        </div>
      ))}
    </div>
  );
}

/* ──────────────────────────────────────────────
   STEP 1 – SIMULATOR SELECTION
────────────────────────────────────────────── */
function StepSimulator({ selected, onSelect }: { selected: Simulator | null; onSelect: (s: Simulator) => void }) {
  return (
    <div>
      <h2 className="text-2xl font-black text-foreground mb-2" style={{ fontFamily: "Orbitron, sans-serif" }}>เลือก Simulator</h2>
      <p className="text-muted-foreground mb-8">เลือกประเภท Simulator ที่คุณต้องการจอง</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {simulators.map((sim) => {
          const isSelected = selected?.id === sim.id;
          return (
            <motion.div key={sim.id}
              whileHover={sim.available ? { y: -4, scale: 1.01 } : {}}
              whileTap={sim.available ? { scale: 0.98 } : {}}
              transition={snappy}
              onClick={() => sim.available && onSelect(sim)}
              className="relative rounded-2xl p-5 cursor-pointer border transition-all"
              style={{
                background: isSelected ? `${sim.color}18` : "oklch(0.16 0.02 240)",
                borderColor: isSelected ? sim.color : sim.available ? `${sim.color}30` : "oklch(0.25 0.02 240)",
                boxShadow: isSelected ? `0 0 24px ${sim.color}30` : "none",
                opacity: sim.available ? 1 : 0.5,
                cursor: sim.available ? "pointer" : "not-allowed",
              }}>
              {/* selected check */}
              {isSelected && (
                <div className="absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center" style={{ background: sim.color }}>
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
              {!sim.available && (
                <Badge className="absolute top-3 right-3 text-xs" style={{ background: "oklch(0.22 0.02 240)", color: "oklch(0.5 0.02 240)" }}>เต็ม</Badge>
              )}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${sim.color}15`, border: `1px solid ${sim.color}35` }}>{sim.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-foreground text-base" style={{ fontFamily: "Orbitron, sans-serif" }}>{sim.name}</h3>
                  </div>
                  <Badge className="mb-2 text-xs" style={{ background: `${sim.color}15`, borderColor: `${sim.color}40`, color: sim.color }}>{sim.category}</Badge>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3">{sim.description}</p>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-semibold ${difficultyColor[sim.difficulty]}`}>⚡ {difficultyLabel[sim.difficulty]}</span>
                    <span className="text-lg font-black" style={{ fontFamily: "Orbitron, sans-serif", color: sim.color }}>฿{sim.pricePerHour.toLocaleString()}<span className="text-xs font-normal text-muted-foreground">/ชม.</span></span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   STEP 2 – DATE & TIME PICKER
────────────────────────────────────────────── */
function StepDateTime({ simulator, selectedDate, selectedSlot, onDateChange, onSlotChange }:
  { simulator: Simulator; selectedDate: Date | null; selectedSlot: TimeSlot | null; onDateChange: (d: Date) => void; onSlotChange: (s: TimeSlot) => void }) {
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const { first, total } = buildCalendar(viewYear, viewMonth);
  const slots = selectedDate ? generateTimeSlots(selectedDate) : [];

  const prevMonth = () => { if (viewMonth === 0) { setViewYear(y => y - 1); setViewMonth(11); } else setViewMonth(m => m - 1); };
  const nextMonth = () => { if (viewMonth === 11) { setViewYear(y => y + 1); setViewMonth(0); } else setViewMonth(m => m + 1); };
  const isPast = (d: number) => new Date(viewYear, viewMonth, d) < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const isSelected = (d: number) => selectedDate?.getDate() === d && selectedDate?.getMonth() === viewMonth && selectedDate?.getFullYear() === viewYear;

  return (
    <div>
      <h2 className="text-2xl font-black text-foreground mb-2" style={{ fontFamily: "Orbitron, sans-serif" }}>เลือกวันและเวลา</h2>
      <p className="text-muted-foreground mb-8">เลือกวันและ slot เวลาที่ต้องการจอง</p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calendar */}
        <div className="rounded-2xl p-6 border" style={{ background: "oklch(0.16 0.02 240)", borderColor: "oklch(0.25 0.02 240)" }}>
          <div className="flex items-center justify-between mb-6">
            <button onClick={prevMonth} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-muted transition-colors"><ChevronLeft className="w-4 h-4" /></button>
            <span className="font-bold text-foreground" style={{ fontFamily: "Rajdhani, sans-serif" }}>{months[viewMonth]} {viewYear}</span>
            <button onClick={nextMonth} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-muted transition-colors"><ChevronRight className="w-4 h-4" /></button>
          </div>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {days.map(d => <div key={d} className="text-center text-xs text-muted-foreground py-1 font-semibold">{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {[...Array(first)].map((_, i) => <div key={`e${i}`} />)}
            {[...Array(total)].map((_, i) => {
              const d = i + 1;
              const past = isPast(d);
              const sel = isSelected(d);
              return (
                <motion.button key={d}
                  whileTap={!past ? { scale: 0.92 } : {}}
                  onClick={() => !past && onDateChange(new Date(viewYear, viewMonth, d))}
                  disabled={past}
                  className="aspect-square rounded-lg text-sm font-semibold flex items-center justify-center transition-all"
                  style={{
                    background: sel ? simulator.color : "transparent",
                    color: sel ? "white" : past ? "oklch(0.35 0.02 240)" : "oklch(0.85 0.02 240)",
                    cursor: past ? "not-allowed" : "pointer",
                    boxShadow: sel ? `0 0 12px ${simulator.color}50` : "none",
                  }}>
                  {d}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Time slots */}
        <div>
          {selectedDate ? (
            <>
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-4 h-4 text-primary" />
                <span className="font-bold text-foreground text-sm">
                  {selectedDate.getDate()} {months[selectedDate.getMonth()]} {selectedDate.getFullYear()}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
                {slots.map((slot) => {
                  const isSel = selectedSlot?.id === slot.id;
                  return (
                    <motion.button key={slot.id}
                      whileTap={slot.available ? { scale: 0.96 } : {}}
                      onClick={() => slot.available && onSlotChange(slot)}
                      disabled={!slot.available}
                      className="rounded-xl p-3 text-left border transition-all"
                      style={{
                        background: isSel ? `${simulator.color}20` : slot.booked ? "oklch(0.14 0.02 240)" : "oklch(0.16 0.02 240)",
                        borderColor: isSel ? simulator.color : slot.booked ? "oklch(0.22 0.02 240)" : "oklch(0.25 0.02 240)",
                        cursor: slot.available ? "pointer" : "not-allowed",
                        opacity: slot.booked ? 0.45 : 1,
                      }}>
                      <Clock className="w-3 h-3 mb-1" style={{ color: isSel ? simulator.color : "oklch(0.55 0.02 240)" }} />
                      <div className="text-xs font-semibold" style={{ color: isSel ? simulator.color : "oklch(0.8 0.02 240)", fontFamily: "JetBrains Mono, monospace" }}>{slot.time}</div>
                      <div className="text-xs mt-1" style={{ color: slot.booked ? "oklch(0.45 0.02 240)" : "oklch(0.55 0.18 145)" }}>
                        {slot.booked ? "ถูกจองแล้ว" : "ว่าง"}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
              <div className="flex gap-4 mt-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm" style={{ background: "oklch(0.55 0.18 145 / 0.4)" }} />ว่าง</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm" style={{ background: "oklch(0.22 0.02 240)" }} />เต็ม</span>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center py-12">
              <Calendar className="w-12 h-12 text-muted-foreground mb-3 opacity-40" />
              <p className="text-muted-foreground text-sm">เลือกวันจากปฏิทินก่อน<br />เพื่อดู slot เวลาว่าง</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   STEP 3 – DRIVER INFO FORM
────────────────────────────────────────────── */
interface DriverInfo { name: string; phone: string; email: string; driverTag: string; experience: string; }

function StepDriverInfo({ info, onChange }: { info: DriverInfo; onChange: (info: DriverInfo) => void }) {
  const update = (key: keyof DriverInfo, val: string) => onChange({ ...info, [key]: val });
  return (
    <div>
      <h2 className="text-2xl font-black text-foreground mb-2" style={{ fontFamily: "Orbitron, sans-serif" }}>ข้อมูลนักแข่ง</h2>
      <p className="text-muted-foreground mb-8">กรอกข้อมูลของคุณเพื่อยืนยันการจอง</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-foreground flex items-center gap-2"><User className="w-4 h-4 text-primary" />ชื่อ-นามสกุล <span className="text-destructive">*</span></Label>
          <Input value={info.name} onChange={e => update("name", e.target.value)} placeholder="เช่น สมชาย ใจดี"
            className="bg-card border-border focus:border-primary transition-colors" style={{ fontFamily: "Rajdhani, sans-serif" }} />
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-foreground flex items-center gap-2"><Phone className="w-4 h-4 text-primary" />เบอร์โทรศัพท์ <span className="text-destructive">*</span></Label>
          <Input value={info.phone} onChange={e => update("phone", e.target.value)} placeholder="เช่น 081-234-5678" type="tel"
            className="bg-card border-border focus:border-primary transition-colors" />
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-foreground flex items-center gap-2"><Mail className="w-4 h-4 text-primary" />อีเมล</Label>
          <Input value={info.email} onChange={e => update("email", e.target.value)} placeholder="เช่น driver@email.com" type="email"
            className="bg-card border-border focus:border-primary transition-colors" />
        </div>
        <div className="space-y-2">
          <Label className="text-sm font-semibold text-foreground flex items-center gap-2"><Car className="w-4 h-4 text-primary" />Driver Tag (ชื่อในเกม)</Label>
          <Input value={info.driverTag} onChange={e => update("driverTag", e.target.value)} placeholder="เช่น SENNA_TH"
            className="bg-card border-border focus:border-primary transition-colors font-mono" />
        </div>
        <div className="sm:col-span-2 space-y-2">
          <Label className="text-sm font-semibold text-foreground">ประสบการณ์การแข่ง</Label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { value: "beginner", label: "🟢 ผู้เริ่มต้น", desc: "เล่นครั้งแรก" },
              { value: "intermediate", label: "🟡 ระดับกลาง", desc: "เคยเล่นแล้ว" },
              { value: "expert", label: "🔴 ผู้เชี่ยวชาญ", desc: "แข่งมาแล้ว" },
            ].map(opt => (
              <button key={opt.value} onClick={() => update("experience", opt.value)}
                className="rounded-xl p-4 text-center border transition-all"
                style={{
                  background: info.experience === opt.value ? "oklch(0.52 0.24 15 / 0.15)" : "oklch(0.16 0.02 240)",
                  borderColor: info.experience === opt.value ? "oklch(0.52 0.24 15)" : "oklch(0.25 0.02 240)",
                }}>
                <div className="text-lg mb-1">{opt.label.split(" ")[0]}</div>
                <div className="text-xs font-semibold text-foreground">{opt.label.split(" ").slice(1).join(" ")}</div>
                <div className="text-xs text-muted-foreground mt-1">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   STEP 4 – CONFIRMATION
────────────────────────────────────────────── */
function StepConfirm({ simulator, selectedDate, selectedSlot, driverInfo, bookingId }:
  { simulator: Simulator; selectedDate: Date; selectedSlot: TimeSlot; driverInfo: DriverInfo; bookingId: string }) {
  const months = ["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];
  const rows = [
    { label: "Simulator", value: simulator.name, icon: simulator.icon },
    { label: "วันที่", value: `${selectedDate.getDate()} ${months[selectedDate.getMonth()]} ${selectedDate.getFullYear()}` },
    { label: "เวลา", value: selectedSlot.time },
    { label: "นักแข่ง", value: driverInfo.name },
    { label: "โทรศัพท์", value: driverInfo.phone },
    { label: "Driver Tag", value: driverInfo.driverTag || "-" },
    { label: "ราคา", value: `฿${simulator.pricePerHour.toLocaleString()}` },
  ];
  return (
    <div>
      <h2 className="text-2xl font-black text-foreground mb-2" style={{ fontFamily: "Orbitron, sans-serif" }}>ยืนยันการจอง</h2>
      <p className="text-muted-foreground mb-8">ตรวจสอบข้อมูลก่อนยืนยัน</p>
      {/* Booking ID */}
      <div className="rounded-2xl p-5 mb-6 text-center" style={{ background: `${simulator.color}12`, border: `1px solid ${simulator.color}40` }}>
        <div className="text-xs text-muted-foreground mb-1 tracking-widest">BOOKING ID</div>
        <div className="text-3xl font-black tracking-widest" style={{ fontFamily: "Orbitron, sans-serif", color: simulator.color }}>{bookingId}</div>
      </div>
      {/* Details */}
      <div className="rounded-2xl border overflow-hidden mb-6" style={{ borderColor: "oklch(0.25 0.02 240)" }}>
        {rows.map((row, i) => (
          <div key={i} className="flex items-center justify-between px-5 py-3.5 border-b last:border-b-0" style={{ borderColor: "oklch(0.22 0.02 240)", background: i % 2 === 0 ? "oklch(0.16 0.02 240)" : "oklch(0.14 0.02 240)" }}>
            <span className="text-sm text-muted-foreground">{row.label}</span>
            <span className="text-sm font-semibold text-foreground text-right">{row.icon ? `${row.icon} ` : ""}{row.value}</span>
          </div>
        ))}
      </div>
      <div className="flex items-start gap-3 rounded-xl p-4" style={{ background: "oklch(0.62 0.22 35 / 0.08)", border: "1px solid oklch(0.62 0.22 35 / 0.3)" }}>
        <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "oklch(0.72 0.22 35)" }} />
        <p className="text-xs text-muted-foreground leading-relaxed">
          กรุณามาถึงก่อนเวลาอย่างน้อย 15 นาที เพื่อเตรียมตัวและปรับ Simulator ให้เหมาะสม นำ Booking ID มาแสดงที่เคาน์เตอร์
        </p>
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────
   SUCCESS SCREEN
────────────────────────────────────────────── */
function SuccessScreen({ simulator, bookingId, onNew }: { simulator: Simulator; bookingId: string; onNew: () => void }) {
  const navigate = useNavigate();
  return (
    <motion.div className="text-center py-10"
      initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={gentle}>
      {/* Animated checkmark */}
      <motion.div
        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ ...gentle, delay: 0.1 }}
        className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
        style={{ background: "oklch(0.52 0.18 145 / 0.15)", border: "3px solid oklch(0.52 0.18 145)" }}>
        <Check className="w-12 h-12" style={{ color: "oklch(0.65 0.18 145)" }} />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ ...gentle, delay: 0.2 }}>
        <h2 className="text-3xl font-black text-foreground mb-2" style={{ fontFamily: "Orbitron, sans-serif" }}>จองสำเร็จ!</h2>
        <p className="text-muted-foreground mb-6">การจองของคุณได้รับการยืนยันแล้ว</p>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ ...gentle, delay: 0.3 }}
        className="rounded-2xl p-6 mb-8 mx-auto max-w-sm"
        style={{ background: `${simulator.color}10`, border: `1px solid ${simulator.color}40` }}>
        <div className="text-xs text-muted-foreground mb-2 tracking-widest">BOOKING ID ของคุณ</div>
        <div className="text-4xl font-black tracking-widest mb-2" style={{ fontFamily: "Orbitron, sans-serif", color: simulator.color }}>{bookingId}</div>
        <div className="text-xs text-muted-foreground">บันทึก ID นี้ไว้เพื่อใช้ Check-in</div>
      </motion.div>
      <motion.div className="flex flex-col sm:flex-row gap-3 justify-center"
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ ...gentle, delay: 0.4 }}>
        <Button onClick={onNew} variant="outline" className="font-bold tracking-wider border-primary text-primary hover:bg-primary/10">
          จองอีกครั้ง
        </Button>
        <Button onClick={() => navigate("/")}
          className="font-bold tracking-wider"
          style={{ background: "linear-gradient(135deg, oklch(0.52 0.24 15), oklch(0.48 0.22 10))" }}>
          กลับหน้าหลัก
        </Button>
      </motion.div>
    </motion.div>
  );
}

/* ──────────────────────────────────────────────
   MAIN BOOKING PAGE
────────────────────────────────────────────── */
export default function BookingPage() {
  const navigate = useNavigate();
  const { simulatorId } = useParams<{ simulatorId: string }>();
  const preselected = simulators.find(s => s.id === simulatorId) ?? null;

  const [step, setStep] = useState(preselected ? 1 : 0);
  const [done, setDone] = useState(false);
  const [bookingId] = useState(genBookingId);

  const [selectedSim, setSelectedSim] = useState<Simulator | null>(preselected);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);
  const [driverInfo, setDriverInfo] = useState<DriverInfo>({ name: "", phone: "", email: "", driverTag: "", experience: "beginner" });

  const canNext = useCallback(() => {
    if (step === 0) return !!selectedSim?.available;
    if (step === 1) return !!selectedDate && !!selectedSlot;
    if (step === 2) return driverInfo.name.trim().length > 0 && driverInfo.phone.trim().length > 0;
    if (step === 3) return true;
    return false;
  }, [step, selectedSim, selectedDate, selectedSlot, driverInfo]);

  const handleNext = () => {
    if (!canNext()) { toast.error("กรุณากรอกข้อมูลให้ครบก่อน"); return; }
    if (step === 3) {
      setDone(true);
      toast.success("จองสำเร็จ! 🏁", { description: `Booking ID: ${bookingId}` });
      return;
    }
    setStep(s => s + 1);
  };

  const handleReset = () => {
    setStep(0); setDone(false);
    setSelectedSim(null); setSelectedDate(null); setSelectedSlot(null);
    setDriverInfo({ name: "", phone: "", email: "", driverTag: "", experience: "beginner" });
  };

  const accentColor = selectedSim?.color ?? "oklch(0.52 0.24 15)";

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <nav className="sticky top-0 z-40 border-b px-6 md:px-12 py-4 flex items-center gap-4"
        style={{ borderColor: "oklch(0.22 0.02 240)", background: "oklch(0.12 0.018 240 / 0.95)", backdropFilter: "blur(12px)" }}>
        <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-7 h-7 rounded-md flex items-center justify-center" style={{ background: "linear-gradient(135deg, oklch(0.52 0.24 15), oklch(0.62 0.22 35))" }}>
            <Flag className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-bold tracking-widest text-foreground hidden sm:block" style={{ fontFamily: "Orbitron, sans-serif" }}>
            RACE<span className="text-primary">SIM</span>
          </span>
        </button>
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground font-semibold">จองเวลาแข่ง</span>
        {selectedSim && (
          <>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
            <Badge style={{ background: `${selectedSim.color}20`, borderColor: `${selectedSim.color}50`, color: selectedSim.color }} className="text-xs">
              {selectedSim.icon} {selectedSim.name}
            </Badge>
          </>
        )}
      </nav>

      <div className="max-w-3xl mx-auto px-4 md:px-6 py-10">
        {done && selectedSim && selectedDate && selectedSlot ? (
          <SuccessScreen simulator={selectedSim} bookingId={bookingId} onNew={handleReset} />
        ) : (
          <>
            {/* Step bar */}
            <StepBar current={step} />

            {/* Step content */}
            <div className="rounded-2xl border p-6 md:p-8 mb-6" style={{ background: "oklch(0.14 0.018 240)", borderColor: "oklch(0.22 0.02 240)" }}>
              <AnimatePresence mode="wait">
                <motion.div key={step} {...slideIn} transition={gentle}>
                  {step === 0 && <StepSimulator selected={selectedSim} onSelect={sim => { setSelectedSim(sim); setSelectedDate(null); setSelectedSlot(null); }} />}
                  {step === 1 && selectedSim && <StepDateTime simulator={selectedSim} selectedDate={selectedDate} selectedSlot={selectedSlot} onDateChange={d => { setSelectedDate(d); setSelectedSlot(null); }} onSlotChange={setSelectedSlot} />}
                  {step === 2 && <StepDriverInfo info={driverInfo} onChange={setDriverInfo} />}
                  {step === 3 && selectedSim && selectedDate && selectedSlot && <StepConfirm simulator={selectedSim} selectedDate={selectedDate} selectedSlot={selectedSlot} driverInfo={driverInfo} bookingId={bookingId} />}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Summary mini bar */}
            {selectedSim && (step > 0) && (
              <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={gentle}
                className="rounded-xl p-4 mb-6 flex flex-wrap items-center gap-3 text-sm border"
                style={{ background: `${selectedSim.color}10`, borderColor: `${selectedSim.color}30` }}>
                <span className="text-muted-foreground">สรุป:</span>
                <Badge style={{ background: `${selectedSim.color}20`, color: selectedSim.color }}>{selectedSim.icon} {selectedSim.name}</Badge>
                {selectedDate && <Badge style={{ background: "oklch(0.22 0.02 240)", color: "oklch(0.75 0.02 240)" }}>📅 {selectedDate.getDate()}/{selectedDate.getMonth() + 1}/{selectedDate.getFullYear()}</Badge>}
                {selectedSlot && <Badge style={{ background: "oklch(0.22 0.02 240)", color: "oklch(0.75 0.02 240)" }}>🕐 {selectedSlot.time}</Badge>}
                <span className="ml-auto font-black" style={{ fontFamily: "Orbitron, sans-serif", color: selectedSim.color }}>฿{selectedSim.pricePerHour.toLocaleString()}</span>
              </motion.div>
            )}

            {/* Nav buttons */}
            <div className="flex justify-between items-center">
              <Button variant="outline" onClick={() => step === 0 ? navigate("/") : setStep(s => s - 1)}
                className="font-bold tracking-wider px-6 border-border">
                <ChevronLeft className="mr-1 w-4 h-4" />
                {step === 0 ? "กลับ" : "ย้อนกลับ"}
              </Button>
              <motion.div whileTap={{ scale: 0.97 }} transition={snappy}>
                <Button onClick={handleNext} disabled={!canNext()}
                  className="font-bold tracking-wider px-8 disabled:opacity-40"
                  style={{ background: canNext() ? `linear-gradient(135deg, ${accentColor}, oklch(0.48 0.22 10))` : undefined, boxShadow: canNext() ? `0 4px 18px ${accentColor}40` : "none" }}>
                  {step === 3 ? (
                    <><Check className="mr-2 w-4 h-4" />ยืนยันการจอง</>
                  ) : (
                    <>ถัดไป <ChevronRight className="ml-1 w-4 h-4" /></>
                  )}
                </Button>
              </motion.div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
