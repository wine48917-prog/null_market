"use client";

import { motion } from "framer-motion";
import {
  ArrowUpLeft, BadgeCheck, Boxes, ChevronLeft, Code2, Compass,
  FileKey2, Hash, Layers3, Menu, MessageCircle, Search, ShieldCheck,
  Users, Wallet, X
} from "lucide-react";
import { useMemo, useState } from "react";

const categories = [
  { title: "الأرقام", description: "أرقام وخطوط مع تفاصيل واضحة", icon: Hash, count: "الأرقام" },
  { title: "الجروبات", description: "مجموعات ومجتمعات للبيع", icon: Users, count: "الجروبات" },
  { title: "الحسابات", description: "حسابات رقمية متنوعة", icon: Wallet, count: "الحسابات" },
  { title: "اليوزرات", description: "معرّفات مميزة ونادرة", icon: BadgeCheck, count: "اليوزرات" },
  { title: "الأكواد الأمنية", description: "أدوات وفحوصات أمنية قانونية", icon: Code2, count: "الأكواد الأمنية" },
  { title: "خدمات التحقق", description: "خدمات رقمية ضمن الاستخدام المسموح", icon: ShieldCheck, count: "الخدمات" }
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const filtered = useMemo(
    () => categories.filter((item) => (item.title + item.description).includes(query.trim())),
    [query]
  );

  return (
    <main className="min-h-screen pb-16">
      <header className="shell flex items-center justify-between py-5">
        <a href="#" className="flex items-center gap-3" aria-label="NULL MARKET home">
          <span className="grid h-11 w-11 place-items-center rounded-2xl border border-white/15 bg-white/[.06] text-lg font-black tracking-tight">N</span>
          <span>
            <span className="block text-[15px] font-black tracking-[.19em]">NULL <span className="silver-text">MARKET</span></span>
            <span className="mt-1 block text-[9px] tracking-[.28em] text-[#777e89]">THE DIGITAL EXCHANGE</span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-[#a4aab4] md:flex">
          <a className="transition hover:text-white" href="#categories">الأقسام</a>
          <a className="transition hover:text-white" href="#how">كيف يعمل؟</a>
          <a className="transition hover:text-white" href="#safety">الأمان</a>
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <button className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-[#d8dce2] transition hover:bg-white/[.06]">تسجيل الدخول</button>
          <button className="rounded-xl bg-[#d8dce2] px-4 py-2.5 text-sm font-bold text-[#101216] transition hover:bg-white">إنشاء حساب</button>
        </div>
        <button className="rounded-xl border border-white/10 p-2.5 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="فتح القائمة">
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </header>

      {menuOpen && <div className="shell glass mb-4 grid gap-1 rounded-2xl p-3 md:hidden">
        <a className="rounded-xl p-3 text-sm text-[#c4c9d1]" href="#categories" onClick={() => setMenuOpen(false)}>الأقسام</a>
        <a className="rounded-xl p-3 text-sm text-[#c4c9d1]" href="#how" onClick={() => setMenuOpen(false)}>كيف يعمل؟</a>
        <a className="rounded-xl p-3 text-sm text-[#c4c9d1]" href="#safety" onClick={() => setMenuOpen(false)}>الأمان</a>
      </div>}

      <section className="shell relative overflow-hidden pb-16 pt-16 text-center sm:pt-24">
        <div className="pointer-events-none absolute left-1/2 top-10 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-white/[.07] blur-[100px]" />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] tracking-wider text-[#b8bec8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#cbd1da]" /> سوق رقمي متعدد البائعين
          </span>
          <h1 className="mx-auto mt-7 max-w-3xl text-4xl font-black leading-[1.2] tracking-tight sm:text-6xl">
            كل ما تبحث عنه،
            <span className="silver-text block">في مكان واحد.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#9299a4] sm:text-base">
            اكتشف المنتجات والخدمات الرقمية، أو اعرض سلعتك وابدأ البيع بسهولة من حسابك.
          </p>
          <div className="mx-auto mt-8 flex max-w-md flex-col justify-center gap-3 sm:flex-row">
            <a href="#categories" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#d9dde4] px-6 py-3.5 text-sm font-bold text-[#101216] transition hover:bg-white">
              تصفح الأقسام <ArrowUpLeft size={17} />
            </a>
            <button className="rounded-xl border border-white/15 bg-white/[.035] px-6 py-3.5 text-sm font-semibold text-[#e1e4e9] transition hover:bg-white/[.08]">ابدأ البيع</button>
          </div>
        </motion.div>
        <div className="mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-2 sm:gap-4">
          {[["06", "أقسام منظمة"], ["24/7", "تصفح متاح"], ["01", "منصة واحدة"]].map(([number, label]) => (
            <div key={label} className="glass rounded-2xl px-2 py-4 sm:px-5">
              <div className="silver-text text-xl font-black sm:text-2xl">{number}</div>
              <div className="mt-1 text-[10px] text-[#858c97] sm:text-xs">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="categories" className="shell scroll-mt-8 pt-5">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[10px] font-bold tracking-[.25em] text-[#8f96a1]">EXPLORE MARKET</p>
            <h2 className="text-2xl font-black sm:text-3xl">تصفح <span className="silver-text">الأقسام</span></h2>
            <p className="mt-2 text-sm text-[#858c97]">اختار القسم المناسب وشوف المعروضات.</p>
          </div>
          <label className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/[.035] px-4 py-3 sm:max-w-xs">
            <Search size={17} className="text-[#858c97]" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن قسم..." className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#737a85]" />
          </label>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.a href="#" key={item.title} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .04 }} className="market-card glass group rounded-2xl p-5">
                <div className="mb-7 flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[.055] text-[#d5dae2]"><Icon size={20} strokeWidth={1.7} /></span>
                  <ChevronLeft size={18} className="text-[#727985] transition group-hover:-translate-x-1 group-hover:text-white" />
                </div>
                <h3 className="text-lg font-bold">{item.title}</h3>
                <p className="mt-2 text-xs leading-6 text-[#858c97]">{item.description}</p>
              </motion.a>
            );
          })}
          {filtered.length === 0 && <p className="col-span-full py-10 text-center text-sm text-[#858c97]">مفيش قسم مطابق للبحث.</p>}
        </div>
      </section>

      <section id="how" className="shell mt-20 scroll-mt-8">
        <div className="glass grid gap-8 rounded-3xl p-6 sm:grid-cols-2 sm:items-center sm:p-9">
          <div>
            <p className="mb-2 text-[10px] font-bold tracking-[.25em] text-[#8f96a1]">SELL WITH NULL</p>
            <h2 className="text-2xl font-black leading-snug sm:text-3xl">عندك سلعة؟ <span className="silver-text">اعرضها بنفسك.</span></h2>
            <p className="mt-3 max-w-md text-sm leading-7 text-[#9299a4]">أنشئ حساب، أضف تفاصيل المنتج والسعر وطريقة التواصل، وتابع إعلاناتك من مكان واحد.</p>
            <button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#d9dde4] px-5 py-3 text-sm font-bold text-[#101216] transition hover:bg-white">انشر سلعتك <ArrowUpLeft size={16} /></button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              [Layers3, "أضف التفاصيل", "اسم المنتج ووصفه وسعره"],
              [MessageCircle, "حدد التواصل", "وسيلة تواصل واضحة"],
              [Compass, "اختر القسم", "وصل إعلانك للمهتمين"],
              [FileKey2, "تابع إعلانك", "إدارة أسهل من حسابك"]
            ].map(([Icon, title, desc]) => {
              const StepIcon = Icon as typeof Layers3;
              return <div key={title as string} className="rounded-2xl border border-white/[.08] bg-black/20 p-4">
                <StepIcon size={18} className="mb-4 text-[#c6ccd5]" />
                <p className="text-sm font-bold">{title as string}</p>
                <p className="mt-1 text-[11px] leading-5 text-[#858c97]">{desc as string}</p>
              </div>;
            })}
          </div>
        </div>
      </section>

      <section id="safety" className="shell mt-5">
        <div className="flex flex-col gap-3 rounded-2xl border border-white/[.08] bg-white/[.025] p-5 sm:flex-row sm:items-center">
          <ShieldCheck className="shrink-0 text-[#c6ccd5]" size={22} />
          <div>
            <h3 className="text-sm font-bold">تجارة رقمية بمسؤولية</h3>
            <p className="mt-1 text-xs leading-6 text-[#858c97]">يُسمح بالمنتجات والخدمات القانونية فقط. يُحظر الاحتيال والبرمجيات الضارة واستهداف حسابات أو أرقام الآخرين أو تعطيلها.</p>
          </div>
        </div>
      </section>

      <footer className="shell mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/[.08] py-7 text-center sm:flex-row sm:text-right">
        <p className="text-[11px] tracking-[.2em] text-[#8d949f]">NULL MARKET</p>
        <p className="text-[11px] text-[#686f7a]">© 2026 NULL MARKET. ALL RIGHTS RESERVED.</p>
      </footer>
    </main>
  );
}