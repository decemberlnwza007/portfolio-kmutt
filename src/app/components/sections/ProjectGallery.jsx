'use client';

import { useRef, useState, useEffect } from 'react';

const PROJECTS = [
  { id:'gumlungjai foundation', name:'เว็บไซต์ขอทุนปริญญาตรีมูลนิธิกำลังใจ', desc:'เว็บไซต์ขอทุนปริญญาตรีมูลนิธิกำลังใจเพื่อความสะดวกต่อการส่งเอกสาร', stacks:['Vue 3', 'Tailwindcss','Node.js','Microsoft SQL Server','Pinia'], demo_link: 'https://web.mrgshrimp.com/thegift' },
  { id:'lily-chatbot', name:'Lily Chatbot', desc:'แชตบอทโทนอุ่น ช่วยสุขภาพใจ + Prompt Design', stacks:['Next.js (App Router)','RSC','OpenAI API','Vercel','Tailwind'] },
  { id:'ev-rental', name:'EV Rental App', desc:'แอปเช่ารถไฟฟ้า UI คลีน จองง่าย แจ้งเตือนครบ', stacks:['React Native','Expo','Zustand','Stripe (mock)'] },
  { id:'portfolio-kmutt', name:'KMUTT Orange Portfolio', desc:'พอร์ตสมัครมหาลัย โทนส้ม พระจอมฯ เนียน ๆ', stacks:['Next.js 15','Tailwind','RSC','Turbopack'] },
];

export default function ProjectGallery() {
  const [active, setActive] = useState(null);
  const dlgRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

    useEffect(() => {
    if (!active) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const t = setTimeout(() => {
      const btn = dlgRef.current?.querySelector('button[aria-label="Close"]');
    }, 0);
    return () => {
      document.documentElement.style.overflow = prev || '';
      clearTimeout(t);
    };
  }, [active]);


  const show = (p) => { setActive(p); dlgRef.current?.showModal?.(); };
  const close = () => { setActive(null); dlgRef.current?.close?.(); };

  return (
    <section id="projects" className="relative overflow-hidden
    w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]
    bg-white
    scroll-mt-20">
      <div className="mx-auto max-w-12xl px-4 md:px-8">
        <div className="text-center max-w-12xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm bg-[#FFEFE5] text-[#C94E0E]">ผลงาน</span>
          <h2 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight text-[#0f172a]">Projects</h2>
          <p className="mt-2 text-[#334155]">คลิกชื่อผลงานเพื่อดูเทคโนโลยีที่ใช้</p>
        </div>

        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-7">
          {PROJECTS.map((p) => (
            <li key={p.id}>
              <button
                onClick={() => show(p)}
                className="group w-full text-left rounded-3xl border border-[#FFD7BD] bg-white shadow-[0_12px_30px_rgba(16,24,40,.08)] hover:shadow-[0_18px_44px_rgba(16,24,40,.14)] hover:-translate-y-0.5 transition overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-bold text-[#0f172a] text-lg leading-snug group-hover:text-[#F37021] transition">
                      {p.name}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm text-[#334155] line-clamp-3">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stacks.slice(0, 3).map((t) => (
                      <span key={t} className="text-[11px] px-2.5 py-1 rounded-full bg-white border border-[#FFE0CC] text-[#7A2E10]">
                        {t}
                      </span>
                    ))}
                    {p.stacks.length > 3 && (
                      <span className="text-[11px] px-2 py-1 rounded-full bg-[#F37021] text-white">
                        +{p.stacks.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dlgRef}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="
          p-0 m-0 border-0 bg-transparent
          open:grid open:place-items-center
          w-screen h-screen max-w-none max-h-none
          backdrop:bg-black/60 backdrop:backdrop-blur-sm
        "
      >
        {active && (
          <div
            role="dialog" aria-modal="true"
            className="
              w-[min(92vw,820px)]
              rounded-3xl overflow-hidden bg-white
              shadow-[0_24px_80px_rgba(16,24,40,0.25)]
              [animation:modal-in_0.18s_ease-out_forwards]
            "
          >
            <div className="bg-gradient-to-r from-[#F37021] to-[#FB7A2C] px-6 md:px-7 py-5 text-white">
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <h3 className="font-bold text-lg md:text-xl leading-tight line-clamp-2">
                    {active.name}
                  </h3>
                  <p className="text-sm/relaxed opacity-90 mt-1">{active.desc}</p>
                </div>
                <button
                  onClick={close}
                  className="h-10 w-10 grid place-items-center rounded-xl bg-white/15 hover:bg-white/25 active:scale-95 transition"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="px-6 md:px-7 py-6 max-h-[70vh] overflow-auto">
              <h4 className="text-sm font-semibold text-[#0f172a]">Tech Stack</h4>

              <div className="mt-3 flex flex-wrap gap-2">
                {active.stacks.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full bg-[#FFEFE5] border border-[#FFD7BD] text-[#7A2E10]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="px-6 md:px-7 py-6 max-h-[70vh] overflow-auto">
              <h4 className="text-sm font-semibold text-[#0f172a]">Demo</h4>
              <a href={active.demo_link} target='_blank' className='text-blue-500 hover:text-blue-600'>{ active.demo_link }</a>
              </div>
            
          </div>
        )}

      </dialog>

    </section>
  );
}
