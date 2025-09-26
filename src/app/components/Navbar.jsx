'use client';

import { useEffect, useState } from 'react';

const links = [
    { href: '#about', label: 'เกี่ยวกับ' },
    { href: '#education', label: 'ประวัติการศึกษา' },
    { href: '#projects', label: 'ผลงาน' },
    { href: '#tournament', label: 'การแข่งขัน' },
    { href: '#certs', label: 'เกียรติบัตร' },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState('');
    const [scrolled, setScrolled] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const secs = links.map(l => document.querySelector(l.href)).filter(Boolean);

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(`#${e.target.id}`);
                });
            },
            { rootMargin: '-55% 0px -40% 0px', threshold: 0.01 }
        );
        secs.forEach((s) => io.observe(s));

        const onScroll = () => {
            const y = window.scrollY;
            const h = document.body.scrollHeight - window.innerHeight;
            setScrolled(y > 4);
            setProgress(h > 0 ? (y / h) * 100 : 0);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => {
            io.disconnect();
            window.removeEventListener('scroll', onScroll);
        };
    }, []);

    const onPrint = () => window.print();

    const NavLink = ({ href, label }) => {
        const isActive = active === href;
        return (
            <a
                href={href}
                onClick={() => setOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={[
                    'px-4 py-2 text-sm font-medium transition-all duration-200 ease-out rounded-lg hover:scale-[1.02]',
                    isActive
                        ? 'text-[#F37021] bg-white/90 shadow-sm'
                        : 'text-gray-600 hover:text-[#F37021] hover:bg-white/60'
                ].join(' ')}
            >
                {label}
            </a>
        );
    };

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <div
                className="h-1 bg-[#F37021] transition-all duration-200 ease-out"
                style={{ width: `${progress}%` }}
            />

            <div className="bg-white">
                <nav className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
                    <a href="#" className="flex items-center gap-3 group">
                        <img
                            src="https://yt3.googleusercontent.com/ytc/AIdro_mNHhRDbGFMKrQ7aQjT_svGq0jJXl8KakGpFRgnsZEtajY=s900-c-k-c0x00ffffff-no-rj" 
                            alt="Logo"
                            className="h-10 w-10 object-contain rounded-lg shadow-sm group-hover:scale-105 transition-transform"
                        />
                        
                        <div className="flex flex-col">
                            <span className="font-bold text-gray-900 text-base leading-tight">
                                My Portfolio
                            </span>
                            <span className="text-xs text-gray-500 font-medium">
                                Phongsakorn Thongrak
                            </span>
                        </div>
                    </a>


                    <div className="hidden md:flex items-center bg-gray-50/80 rounded-xl p-1 gap-1">
                        {links.map((l) => (
                            <NavLink key={l.href} {...l} />
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        {/* <button
              onClick={onPrint}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-[#F37021] text-white text-sm font-medium rounded-lg hover:bg-[#E5661C] transition-colors duration-200"
            >
              พิมพ์/บันทึกเป็น PDF
            </button> */}

                        {/* Mobile menu button */}
                        <button
                            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                            onClick={() => setOpen(!open)}
                            aria-label="Toggle menu"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                {open ? (
                                    <>
                                        <path d="m6 6 12 12" />
                                        <path d="m6 18 12-12" />
                                    </>
                                ) : (
                                    <>
                                        <path d="M4 6h16" />
                                        <path d="M4 12h16" />
                                        <path d="M4 18h16" />
                                    </>
                                )}
                            </svg>
                        </button>
                    </div>
                </nav>
            </div>

            <div className="w-full bg-[#F37021] text-white text-center py-2">
                <div className="text-sm font-medium">
                    King Mongkut's University of Technology Thonburi | KMUTT
                </div>
            </div>

            {/* Mobile menu */}
            <div
                className={[
                    'md:hidden transition-all duration-300 ease-out overflow-hidden bg-white border-t',
                    open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                ].join(' ')}
            >
                <div className="px-4 py-3">
                    <div className="space-y-1">
                        {links.map((l) => {
                            const isActive = active === l.href;
                            return (
                                <a
                                    key={l.href}
                                    href={l.href}
                                    onClick={() => setOpen(false)}
                                    className={[
                                        'block px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200',
                                        isActive
                                            ? 'text-[#F37021] bg-orange-50'
                                            : 'text-gray-600 hover:text-[#F37021] hover:bg-gray-50'
                                    ].join(' ')}
                                >
                                    {l.label}
                                </a>
                            );
                        })}

                        {/* <button
              onClick={() => {
                setOpen(false);
                onPrint();
              }}
              className="w-full mt-3 px-4 py-3 bg-[#F37021] text-white text-sm font-medium rounded-lg hover:bg-[#E5661C] transition-colors duration-200"
            >
              พิมพ์/บันทึกเป็น PDF
            </button> */}
                    </div>
                </div>
            </div>
        </header>
    );
}