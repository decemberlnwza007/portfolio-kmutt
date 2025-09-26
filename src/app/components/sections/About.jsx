export default function About() {
  return (
    <section
      id="about"
      className="
        relative overflow-hidden
        w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]
        bg-white
      "
    >
      <div className="mx-auto max-w-[120rem] px-4 md:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center min-h-[80vh]">
        <div>
          <span className="inline-flex items-center font-bold gap-2 px-4 py-1.5 rounded-full text-sm bg-[#FFEFE5] text-[#C94E0E] shadow-sm">
            SCHOOL OF INFORMATION TECHNOLOGY | SIT
          </span>

          <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-tight text-[#0f172a]">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F37021] to-[#FB7A2C] drop-shadow">
              นายพงศกร ทองรักษ์
            </span>
            &nbsp;- ธันวา
          </h1>

          <p className="mt-4 text-[#334155] max-w-prose">
            {/* โฟกัส Web/Mobile, รัก UI/UX, ชอบสร้างของที่ใช้ได้จริง
            พอร์ตนี้รวบรวม <b>รางวัล</b>, <b>กิจกรรม</b>, <b>โปรเจกต์</b>, และ <b>ทักษะ</b> ที่พร้อมต่อยอดในรั้วมหาลัย */}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#achievements" className="px-6 py-3 rounded-2xl text-white bg-[#F37021] shadow hover:brightness-110 active:scale-95 transition">
              ไฮไลต์รางวัล
            </a>
            <a href="#projects" className="px-6 py-3 rounded-2xl border border-[#F8C7A6] bg-white hover:bg-[#FFF6F0] active:scale-95 transition">
              ดูโปรเจกต์หลัก
            </a>
          </div>

        </div>

    
      </div>      
    </section>
  );
}
