export default function About() {
  return (
    <section
      id="about"
      className="
        relative overflow-hidden
    w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw]
    bg-white
    scroll-mt-20
      "
    >
      <div className="mx-auto max-w-[120rem] px-4 md:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center min-h-[80vh] relative">
        {/* ฝั่งซ้าย */}
        <div>
          <span className="inline-flex items-center font-bold gap-2 px-4 py-1.5 rounded-full text-sm bg-[#FFEFE5] text-[#C94E0E] shadow-sm">
            SCHOOL OF INFORMATION TECHNOLOGY | <div className="bg-sit text-white p-0.5 rounded-sm">SIT</div>
          </span>

          <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-tight text-[#0f172a]">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F37021] to-[#FB7A2C] drop-shadow">
              นายพงศกร ทองรักษ์
            </span>
            &nbsp;- ธันวา
          </h1>

          <p className="mt-4 text-[#334155] max-w-prose">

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

        {/* ฝั่งขวา */}
        <div className="relative flex justify-center md:justify-end">
          {/* วงกลมตกแต่ง */}
          <div className="absolute w-[400px] h-[400px] bg-gradient-to-tr from-[#F37021]/20 to-[#FB7A2C]/10 rounded-full blur-3xl top-1/2 -translate-y-1/2 right-10 animate-pulse"></div>

          {/* รูปคนยืน */}
          <img
            src="/mypic.png"
            alt="ธันวา standing"
            className="relative z-10 w-[380px] drop-shadow-2xl animate-float"

          />

          {/* วัตถุเสริม */}
          <div className="absolute -bottom-10 -right-5 w-24 h-24 bg-gradient-to-tr from-[#F37021] to-[#FB7A2C] rounded-3xl rotate-12 blur-md opacity-70"></div>
        </div>
      </div>
    </section>
  );
}
