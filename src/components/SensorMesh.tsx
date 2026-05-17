"use client";

import { useLang } from "@/lib/i18n";
import { motion } from "framer-motion";

const SENSORS = [
  { en: "Satellites", zh: "卫星", count: "10⁴", c: "#5fdde9" },
  { en: "Smartphones", zh: "智能手机", count: "5×10⁹", c: "#4d8bff" },
  { en: "IoT endpoints", zh: "IoT 终端", count: "2.5×10¹⁰", c: "#3ed8a3" },
  { en: "Cameras", zh: "摄像头", count: "10⁹", c: "#4d8bff" },
  { en: "Drones", zh: "无人机", count: "10⁷", c: "#a47df4" },
  { en: "Bio-sensors", zh: "生物传感器", count: "10⁸", c: "#3ed8a3" },
  { en: "Climate stations", zh: "气候站", count: "10⁵", c: "#5fdde9" },
  { en: "Market feeds", zh: "市场行情", count: "10⁴", c: "#a47df4" },
];

export function SensorMesh() {
  const { lang } = useLang();
  return (
    <div className="cell p-6 md:p-8">
      <div className="flex items-center gap-2 mb-6">
        <div className="font-mono text-[10.5px] tracking-[0.28em] uppercase text-muted">
          {lang === "zh" ? "行星感官网格" : "PLANETARY SENSORIUM"}
        </div>
        <div className="h-px flex-1 bg-line" />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {SENSORS.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="border border-line/70 p-4 relative overflow-hidden"
          >
            <div className="absolute right-3 top-3 h-2 w-2 rounded-full animate-blink" style={{ background: s.c }} />
            <div className={`text-[13px] text-ink/90 ${lang === "zh" ? "cjk" : ""}`}>
              {lang === "zh" ? s.zh : s.en}
            </div>
            <div className="mt-2 font-mono text-[16px]" style={{ color: s.c }}>
              {s.count}
            </div>
            <div className="mt-1 font-mono text-[10px] text-muted uppercase tracking-[0.2em]">
              {lang === "zh" ? "实时上行" : "live uplink"}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
