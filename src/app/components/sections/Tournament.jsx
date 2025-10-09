"use client";

import { useEffect, useRef, useState } from "react";

export default function Tournament() {
  const tournaments = [
    {
      year: "2023",
      name: "การแข่งขันทักษะการเขียนโปรแกรม ระดับภาคกลาง ณ วิทยาลัยเทคนิคกาญจนบุรี",
      org: "สอศ. (สำนักงานคณะกรรมการการอาชีวศึกษา)",
      result: "รางวัลรองชนะเลิศอันดับที่ 2",
      desc: "แข่งขันพัฒนาเว็บแอปพลิเคชันในหัวข้อ ระบบสั่งอาหารออนไลน์ โดยใช้ภาษา PHP ระยะเวลา 8 ชั่วโมง",
      badge: "ระดับภาค",
      thumb: "/1.jpeg",
      cert: "/images/tour/2025-cert.jpg",
    },
    {
      year: "2024",
      name: "การแข่งขันทักษะการเขียนโปรแกรม ระดับชาติ ณ วิทยาลัยเทคนิคสุพรรณบุรี",
      org: "สอศ. (สำนักงานคณะกรรมการการอาชีวศึกษา)",
      result: "อันดับที่ 12 จาก 15 ทีม",
      desc: "สร้างเว็บแอปเพื่อชุมชนด้วย Vue + Node.js + PostgreSQL โฟกัสการใช้งานจริง",
      badge: "ระดับชาติ",
      thumb: "2.jpeg",
      cert: "/images/tour/2024-cert.jpg",
    },
    {
      year: "2025",
      name: "การแข่งขันทักษะการเขียนโปรแกรม ระดับภาคกลาง ณ วิทยาลัยเทคนิคพระนครศรีอยุธยา",
      org: "สอศ. (สำนักงานคณะกรรมการการอาชีวศึกษา)",
      result: "รางวัลรองชนะเลิศอันดับที่ 2",
      desc: "พัฒนา Smart Security ด้วย IoT + Dashboard สำหรับการรักษาความปลอดภัย",
      badge: "ระดับภาค",
      thumb: "3.jpeg",
      cert: "/images/tour/2023-cert.jpg",
    },
    {
      year: "2025",
      name: "การแข่งขันทักษะการเขียนโปรแกรม ระดับภาคกลาง ณ วิทยาลัยเทคนิคตรัง",
      org: "สอศ. (สำนักงานคณะกรรมการการอาชีวศึกษา)",
      result: "อันดับที่ 15 จาก 15 ทีม",
      desc: "พัฒนา Smart Security ด้วย IoT + Dashboard สำหรับการรักษาความปลอดภัย",
      badge: "ระดับชาติ",
      thumb: "4.jpeg",
      cert: "/images/tour/2023-cert.jpg",
    },
    {
      year: "2025",
      name: "การแข่งขันทักษะดิจิทัล Coding Thailand 2025 Ai Driven Future ระดับภาคกลาง",
      org: "สำนักงานส่งเสริมเศรษฐกิจดิจิทัล Depa",
      result: "ได้รับคัดเลือกไปแข่งขันต่อระดับชาติ 1 ใน 6 จาก 15 ทีม",
      desc: "พัฒนา Smart Security ด้วย IoT + Dashboard สำหรับการรักษาความปลอดภัย",
      badge: "ระดับภาคกลาง",
      thumb: "5.jpeg",
      cert: "/images/tour/2023-cert.jpg",
    },
    {
      year: "2025",
      name: "การแข่งขันทักษะดิจิทัล Coding Thailand 2025 Ai Driven Future ระดับชาติ",
      org: "สำนักงานส่งเสริมเศรษฐกิจดิจิทัล Depa",
      desc: "พัฒนา Smart Security ด้วย IoT + Dashboard สำหรับการรักษาความปลอดภัย",
      badge: "ระดับชาติ",
      thumb: "6.jpeg",
      cert: "/images/tour/2023-cert.jpg",
    },
  ];

  const [active, setActive] = useState(null);
  const dlgRef = useRef(null);

  const open = (item) => {
    setActive(item);
    dlgRef.current?.showModal();
  };

  const close = () => {
    dlgRef.current?.close();
    setActive(null);
  };

  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    if (!active) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const t = setTimeout(() => {
      const btn = dlgRef.current?.querySelector('button[aria-label="Close"]');
      btn?.focus();
    }, 0);

    return () => {
      document.documentElement.style.overflow = prev || "";
      clearTimeout(t);
    };
  }, [active]);

  return (
    <section
      id="tournament"
      className="relative bg-white scroll-mt-20 w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]"
    >
      <div className="pointer-events-none absolute -top-24 left-10 w-72 h-72 bg-[#F37021]/15 blur-3xl rounded-full"></div>
      <div className="pointer-events-none absolute -bottom-24 right-10 w-72 h-72 bg-[#FFE7D4]/60 blur-3xl rounded-full"></div>

      <div className="max-w-12xl mx-auto px-4 md:px-6 py-16 md:py-24 relative">
        <header className="mb-12 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm bg-[#FFEFE5] text-[#C94E0E]">
            การแข่งขัน
          </span>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold text-[#0f172a]">
            Tournament & Competitions
          </h2>
          <p className="mt-2 text-[#334155]">
            คลิกเพื่อดูรายละเอียดพร้อมเกียรติบัตร
          </p>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {tournaments.map((item, i) => (
            <div
              key={i}
              onClick={() => open(item)}
              className="group cursor-pointer rounded-2xl border border-[#FFD7BD] bg-gradient-to-b from-white to-[#FFF6F0] shadow-[0_8px_24px_rgba(16,24,40,0.08)] hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(16,24,40,0.12)] transition-all duration-300 overflow-hidden"
            >
              <img
                src={item.thumb}
                alt={item.name}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-[#F37021]">
                    {item.year}
                  </span>
                  <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#F37021] text-white">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-bold text-lg text-[#0f172a] leading-snug">
                  {item.name}
                </h3>
                <p className="text-sm text-[#475569]">{item.org}</p>
                <p className="mt-2 text-sm font-medium text-[#0f172a]/80">
                  {item.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <dialog
        ref={dlgRef}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="
          p-0 m-0 border-0 bg-transparent
          open:grid open:place-items-center
          w-screen h-screen max-w-none max-h-none
          backdrop:bg-black/60
        "
      >
        {active && (
          <div
            className="
              w-[min(92vw,800px)]
              rounded-3xl overflow-hidden
              shadow-[0_24px_80px_rgba(16,24,40,0.25)]
              bg-white
              [animation:modal-in_0.18s_ease-out_forwards]
            "
            role="dialog"
            aria-modal="true"
          >
            {active.thumb && (
              <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-t-3xl">
                <img
                  src={active.thumb}
                  alt="preview"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-white/85 text-[#F37021] backdrop-blur">
                    {active.year}
                  </span>
                  {active.badge && (
                    <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-[#F37021] text-white">
                      {active.badge}
                    </span>
                  )}
                </div>
              </div>
            )}

            <div className="bg-gradient-to-r from-[#F37021] to-[#FB7A2C] px-6 md:px-7 py-4 text-white">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-bold text-lg md:text-xl leading-tight line-clamp-2">
                    {active.name}
                  </h3>
                  {active.org && (
                    <p className="text-sm/relaxed opacity-90 mt-0.5">
                      {active.org}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="px-6 md:px-7 py-5">
              {active.result && (
                <div className="mb-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#FFF3E8] border border-[#FFD7BD] text-[#7A2E10]">
                    ผลงาน: {active.result}
                  </span>
                </div>
              )}

              {active.desc && (
                <p className="text-sm text-[#475569] leading-relaxed">
                  {active.desc}
                </p>
              )}

              {active.cert && (
                <img
                  src={active.cert}
                  alt="certificate"
                  className="mt-5 w-full rounded-xl border border-[#FFE0CC] shadow-md"
                />
              )}

              <div className="mt-6 flex items-center justify-end gap-2">
                {/* {active.cert && (
                  <a
                    href={active.cert}
                    download
                    className="px-4 py-2 rounded-xl border border-[#FFE0CC] text-[#7A2E10] bg-white hover:bg-[#FFF6F0] active:scale-95 transition text-sm"
                  >
                    ดาวน์โหลดเกียรติบัตร
                  </a>
                )} */}
                <button
                  onClick={close}
                  className="px-4 py-2 rounded-xl bg-[#F37021] text-white hover:brightness-110 active:scale-95 transition text-sm"
                >
                  ปิด
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
