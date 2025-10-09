export default function Education() {
  const items = [
    {
      level: 'ประถมศึกษา',
      school: 'โรงเรียนวัดบางปลา (สมุทรวันราษฏ์บำรุง)',
      years: '2015 - 2019',
      logo: '/bangpla.png',      
      bullets: [],
    },
    {
      level: 'มัธยมต้น',
      school: 'โรงเรียนสมุทรสาครวุฒิชัย',
      years: '2020 — 2022',
      gpa: '2.98',
      logo: '/skwc.png',
      bullets: [],
    },
    {
      level: 'ประกาศนียบัตรวิชาชีพ (ปวช.)',
      school: 'วิทยาลัยเทคนิคสมุทรสาคร',
      years: '2023 - 2025',
      gpa: '3.94',
      focus: 'สาขาวิชาเทคโนโลยีสารสนเทศ',
      logo: '/skntc.png',
      bullets: [],
    },
  ];

  const initials = (name) =>
    (name || '')
      .replace(/\(.*?\)/g, '')   
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join('')
      .toUpperCase();

  return (
    <section
      id="education"
      className="relative overflow-hidden w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-white scroll-mt-20"
    >
      <div className="pointer-events-none absolute -top-24 left-10 w-72 h-72 rounded-full bg-[#F37021]/15 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-24 right-10 w-72 h-72 rounded-full bg-[#FFE7D4] blur-3xl"></div>

      <div className="max-w-12xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <header className="mb-10">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm bg-[#FFEFE5] text-[#C94E0E]">
            ประวัติการศึกษา
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-extrabold text-[#0f172a]">
            Education
          </h2>
        </header>

        <ol className="relative border-s-2 md:border-s-0 md:before:content-[''] md:before:absolute md:before:left-0 md:before:right-0 md:before:h-1 md:before:bg-gradient-to-r md:before:from-[#F37021] md:before:via-[#FDB282] md:before:to-[#F37021] md:before:rounded-full md:before:top-12">
          <div className="grid md:grid-cols-3 gap-8">
            {items.map((item, i) => (
              <li key={i} className="relative md:pt-16">
                <span
                  className="
                    absolute -left-3 top-2 md:left-1/2 md:-translate-x-1/2 md:top-8
                    h-6 w-6 rounded-full bg-white border-2 border-[#F37021] shadow
                  "
                >
                  <span className="absolute inset-1 rounded-full bg-[#F37021] opacity-90"></span>
                </span>

                <div
                  className="
                    ms-6 md:ms-0
                    rounded-2xl border border-[#FFE0CC] bg-gradient-to-b from-white to-[#FFF6F0]
                    shadow-[0_10px_30px_rgba(16,24,40,.07)]
                  "
                >
                  <div className="p-5">
                    {/* ====== Header ใหม่: มีโลโก้ ====== */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="
                            h-10 w-10 shrink-0 rounded-lg border border-[#FFD7BD]
                            bg-white/80 shadow-sm overflow-hidden grid place-items-center
                          "
                          aria-label={`Logo ของ ${item.school}`}
                        >
                          {item.logo ? (
                            <img
                              src={item.logo}
                              alt={`โลโก้ ${item.school}`}
                              className="h-full w-full object-contain p-1.5"
                              loading="lazy"
                            />
                          ) : (
                            <span className="text-[11px] font-bold text-[#C94E0E]">
                              {initials(item.school)}
                            </span>
                          )}
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              className="text-[#F37021]"
                              fill="currentColor"
                              aria-hidden
                            >
                              <path d="M12 3 1 9l11 6 11-6-5-2.73V11l-6 3.27L6 11V6.27L12 9l3.5-1.91L12 3Z" />
                            </svg>
                            <h3 className="font-bold text-[#0f172a]">{item.level}</h3>
                          </div>
                          <p className="mt-0.5 text-xs text-[#475569]">{item.school}</p>
                        </div>
                      </div>

                      <span className="text-xs px-2.5 py-1 rounded-full bg-[#FFF3E8] border border-[#FFD7BD] text-[#7A2E10]">
                        {item.years}
                      </span>
                    </div>

                    {/* เอา school ที่ซ้ำด้านล่างออกแล้วนะ */}

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {item.gpa && (
                        <span className="text-xs px-3 py-1 rounded-full bg-[#F37021] text-white shadow">
                          GPA {item.gpa}
                        </span>
                      )}
                      {item.focus && (
                        <span className="text-xs px-3 py-1 rounded-full bg-[#F37021] text-white shadow">
                          {item.focus}
                        </span>
                      )}
                    </div>

                    <ul className="mt-4 space-y-1.5 text-sm text-[#334155]">
                      {item.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#F37021]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </div>
        </ol>
      </div>
    </section>
  );
}
