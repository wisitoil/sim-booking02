export interface Simulator {
  id: string;
  name: string;
  nameEn: string;
  category: string;
  description: string;
  specs: { label: string; value: string }[];
  pricePerHour: number;
  maxDrivers: number;
  difficulty: 'beginner' | 'intermediate' | 'expert';
  color: string;
  icon: string;
  available: boolean;
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
  booked: boolean;
}

export const simulators: Simulator[] = [
  {
    id: 'f1-pro',
    name: 'Formula 1 Pro',
    nameEn: 'F1 Pro Simulator',
    category: 'Formula 1',
    description: 'ประสบการณ์ F1 ที่สมจริงที่สุด พร้อมระบบ Direct Drive Force Feedback และหน้าจอ Triple 4K',
    specs: [
      { label: 'จอภาพ', value: 'Triple 4K 55"' },
      { label: 'Force Feedback', value: 'Direct Drive 25Nm' },
      { label: 'กรอบ', value: 'Carbon Fiber F1' },
      { label: 'เสียง', value: 'Surround 7.1' },
    ],
    pricePerHour: 1200,
    maxDrivers: 1,
    difficulty: 'expert',
    color: '#FF3333',
    icon: '🏎️',
    available: true,
  },
  {
    id: 'gt-racing',
    name: 'GT Racing',
    nameEn: 'GT Racing Simulator',
    category: 'GT Racing',
    description: 'สัมผัสการแข่ง GT3/GT4 ที่ผสานความสนุกกับความท้าทาย เหมาะสำหรับนักแข่งทุกระดับ',
    specs: [
      { label: 'จอภาพ', value: 'Triple 32" 240Hz' },
      { label: 'Force Feedback', value: 'Servo Motor 15Nm' },
      { label: 'กรอบ', value: 'GT Steel Cockpit' },
      { label: 'เสียง', value: 'Surround 5.1' },
    ],
    pricePerHour: 900,
    maxDrivers: 1,
    difficulty: 'intermediate',
    color: '#FF8C00',
    icon: '🚗',
    available: true,
  },
  {
    id: 'rally-x',
    name: 'Rally X',
    nameEn: 'Rally Simulator',
    category: 'Rally',
    description: 'ลุยทุกสภาพเส้นทาง ทั้งดิน หิมะ และลูกรัง พร้อมระบบ Motion Platform 6DOF',
    specs: [
      { label: 'จอภาพ', value: 'Curved 49" Ultra-wide' },
      { label: 'Motion', value: '6DOF Platform' },
      { label: 'Force Feedback', value: 'Hydraulic System' },
      { label: 'เสียง', value: 'Immersive 9.1' },
    ],
    pricePerHour: 1500,
    maxDrivers: 2,
    difficulty: 'intermediate',
    color: '#00C8FF',
    icon: '🏔️',
    available: true,
  },
  {
    id: 'lemans-endurance',
    name: 'Le Mans Endurance',
    nameEn: 'Le Mans LMP1',
    category: 'Endurance',
    description: 'จำลองการแข่ง Le Mans 24 ชั่วโมง ด้วย LMP1 Hypercar พร้อมระบบ VR ครบครัน',
    specs: [
      { label: 'จอภาพ', value: 'VR Headset 8K' },
      { label: 'Force Feedback', value: 'Direct Drive 30Nm' },
      { label: 'กรอบ', value: 'LMP1 Carbon' },
      { label: 'เสียง', value: 'Haptic + 7.1' },
    ],
    pricePerHour: 1800,
    maxDrivers: 1,
    difficulty: 'expert',
    color: '#8B5CF6',
    icon: '🏁',
    available: false,
  },
];

export const generateTimeSlots = (date: Date): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const bookedSlots = [9, 10, 13, 14, 17];
  const dayOfWeek = date.getDay();
  const startHour = 9;
  const endHour = 21;

  for (let hour = startHour; hour < endHour; hour++) {
    const isBooked = bookedSlots.includes(hour) && (dayOfWeek === 6 || dayOfWeek === 0 || Math.random() > 0.6);
    slots.push({
      id: `slot-${hour}`,
      time: `${hour.toString().padStart(2, '0')}:00 - ${(hour + 1).toString().padStart(2, '0')}:00`,
      available: !isBooked,
      booked: isBooked,
    });
  }
  return slots;
};

export const difficultyLabel: Record<string, string> = {
  beginner: 'ผู้เริ่มต้น',
  intermediate: 'ระดับกลาง',
  expert: 'ผู้เชี่ยวชาญ',
};

export const difficultyColor: Record<string, string> = {
  beginner: 'text-green-400',
  intermediate: 'text-yellow-400',
  expert: 'text-red-400',
};
