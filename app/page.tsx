"use client";

import { motion } from "framer-motion";
import {
  ArrowUpLeft, BadgeCheck, Boxes, Check, ChevronLeft, Code2, Compass,
  Hash, Layers3, Menu, MessageCircle, Search, ShieldCheck, SlidersHorizontal,
  Sparkles, Users, Wallet, X, Zap
} from "lucide-react";
import { useMemo, useState } from "react";

const categories = [
  { title: "أرقام", description: "أرقام وخطوط مع تفاصيل واضحة", icon: Hash, tag: "أرقام" },
  { title: "جروبات", description: "مجموعات ومجتمعات رقمية", icon: Users, tag: "مجتمعات" },
  { title: "حسابات", description: "حسابات رقمية متنوعة", icon: Wallet, tag: "حسابات" },
  { title: "يوزرات", description: "معرّفات مميزة ونادرة", icon: BadgeCheck, tag: "معرّفات" },
  { title: "أكواد ملغمة", description: "قسم مستقل للعروض والمواد المنشورة باسمه", icon: Code2, tag: "أكواد" },
  { title: "تبنيد أرقام", description: "عروض وخدمات القسم وفق ضوابط المنصة", icon: ShieldCheck, tag: "خدمات" }
];

const quickLinks = ["الرئيسية", "الأقسام", "طريقة البيع", "ضوابط المنصة"];

export default function Home() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  const filtered = useMemo(
    () => categories.filter((item) => (item.title + item.description).toLowerCase().includes(query.trim().toLowerCase())),
    [query]
  );

  return (
    <main className="min-h-screen overflow-hidden pb-12">
      <header className="shell sticky top-0 z-40 pt-3">
        <div className="nav-glass flex items-center justify-between rounded-2xl px-4 py-3 sm:px-5">
          <a href="#" className="flex items-center gap-3" aria-label="NULL MARKET home">
            <span className="brand-mark grid h-10 w-10 place-items-center rounded-xl text-sm font-black">N.</span>
            <span>
              <span className="block text-sm font-black tracking-[.16em]">NULL <span className="silver-text">MARKET</span></span>
              <span className="mt-0.5 block text-[8px] tracking-[.25em] text-[#858c97]">THE DIGITAL EXCHANGE</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-[13px] text-[#a4aab4] lg:flex">
            <a className="nav-link" href="#">الرئيسية</a>
            <a className="nav-link" href="#categories">الأقسام</a>
            <a className="nav-link" href="#how">طريقة البيع</a>
            <a className="nav-link" href="#safety">ضوابط المنصة</a>
          </nav>

          <div className="hidden items-center gap-2 sm:flex">
            <button onClick={() => setCommandOpen(true)} className="search-shortcut flex items-center gap-2 rounded-xl px-3 py-2 text-xs text-[#9ca3ad]">
              <Search size={14} /> بحث <kbd>⌘ K</kbd>
            </button>
            <a href="#categories" className="rounded-xl bg-[#d9dde4] px-4 py-2.5 text-xs font-extrabold text-[#101216] transition hover:bg-white">استكشف السوق</a>
          </div>
          <button className="rounded-xl border border-white/10 p-2.5 sm:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="فتح القائمة">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {menuOpen && <div className="nav-glass mt-2 grid gap-1 rounded-2xl p-3 sm:hidden">
          {quickLinks.map((label, i) => <a key={label} className="rounded-xl px-3 py-3 text-sm text-[#c5cad2] hover:bg-white/[.06]" href={["#", "#categories", "#how", "#safety"][i]} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <button onClick={() => { setMenuOpen(false); setCommandOpen(true); }} className="mt-1 flex items-center gap-2 rounded-xl bg-white/[.07] px-3 py-3 text-sm"><Search size={16}/> ابحث في السوق</button>
        </div>}
      </header>

      <section className="shell relative pb-12 pt-16 sm:pb-16 sm:pt-24">
        <div className="hero-glow pointer-events-none absolute -top-10 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full" />
        <div className="mx-auto max-w-4xl text-center">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
            <span className="eyebrow inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10px] font-semibold tracking-[.12em] text-[#c2c8d1]">
              <Sparkles size={13} /> سوق رقمي متعدد البائعين
            </span>
            <h1 className="mx-auto mt-7 max-w-3xl text-[clamp(2.5rem,7vw,5.3rem)] font-black leading-[1.12] tracking-[-.055em]">
              سوقك الرقمي،
              <span className="silver-text block">بشكل مختلف.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#9299a4] sm:text-base">
              اكتشف الإعلانات الرقمية، قارن التفاصيل، أو انشر سلعتك بنفسك وتواصل مباشرة مع المهتمين.
            </p>
            <div className="mx-auto mt-8 flex max-w-md flex-col justify-center gap-3 sm:flex-row">
              <a href="#categories" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#d9dde4] px-6 py-3.5 text-sm font-extrabold text-[#101216] shadow-[0_8px_30px_rgba(210,216,226,.12)] transition hover:-translate-y-0.5 hover:bg-white">
                ابدأ الاستكشاف <ArrowUpLeft size={17}/>
              </a>
              <button onClick={() => setCommandOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[.035] px-6 py-3.5 text-sm font-semibold text-[#e1e4e9] transition hover:bg-white/[.08]">
                <Search size={16}/> ابحث عن سلعة
              </button>
            </div>
          </motion.div>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-2 sm:mt-20 sm:gap-4">
          {[
            { value: "06", label: "أقسام رئيسية" },
            { value: "24/7", label: "تصفح المنصة" },
            { value: "∞", label: "فرص للنشر" }
          ].map((stat) => <div key={stat.label} className="stat-card rounded-2xl px-2 py-4 text-center sm:px-5 sm:py-5">
            <div className="silver-text text-2xl font-black sm:text-3xl">{stat.value}</div>
            <div className="mt-1.5 text-[10px] text-[#858c97] sm:text-xs">{stat.label}</div>
          </div>)}
        </div>
      </section>

      <section id="categories" className="shell scroll-mt-28 pt-7">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[9px] font-bold tracking-[.28em] text-[#858d99]">EXPLORE THE MARKET</p>
            <h2 className="text-2xl font-black sm:text-3xl">استكشف <span className="silver-text">الأقسام</span></h2>
            <p className="mt-2 text-sm text-[#858c97]">اختار القسم المناسب وابدأ التصفح.</p>
          </div>
          <label className="search-field flex w-full items-center gap-3 rounded-xl px-4 py-3 sm:max-w-xs">
            <Search size={17} className="shrink-0 text-[#858c97]"/>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن قسم..." className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#737a85]"/>
            <SlidersHorizontal size={15} className="text-[#727985]"/>
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, index) => {
            const Icon = item.icon;
            return <motion.a href="#how" key={item.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .045, duration: .35 }} className="category-card group relative overflow-hidden rounded-2xl p-5 sm:p-6">
              <div className="absolute -left-10 -top-12 h-32 w-32 rounded-full bg-white/[.025] blur-2xl transition group-hover:bg-white/[.07]"/>
              <div className="relative mb-8 flex items-start justify-between">
                <span className="category-icon grid h-12 w-12 place-items-center rounded-xl text-[#d9dee6]"><Icon size={21} strokeWidth={1.65}/></span>
                <span className="rounded-full border border-white/[.08] px-2.5 py-1 text-[9px] text-[#858c97]">{item.tag}</span>
              </div>
              <div className="relative flex items-end justify-between">
                <div>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-[#858c97]">{item.description}</p>
                </div>
                <ChevronLeft size={18} className="mb-1 shrink-0 text-[#747b86] transition group-hover:-translate-x-1 group-hover:text-white"/>
              </div>
            </motion.a>;
          })}
          {filtered.length === 0 && <div className="col-span-full rounded-2xl border border-dashed border-white/10 py-12 text-center">
            <Search className="mx-auto mb-3 text-[#747b86]" size={22}/>
            <p className="text-sm text-[#a0a6b0]">مفيش قسم مطابق للبحث.</p>
            <button onClick={() => setQuery("")} className="mt-3 text-xs text-[#d1d6de] underline underline-offset-4">مسح البحث</button>
          </div>}
        </div>
      </section>

      <section id="how" className="shell mt-20 scroll-mt-28">
        <div className="sell-panel relative overflow-hidden rounded-3xl p-6 sm:p-9">
          <div className="absolute -left-24 -top-28 h-72 w-72 rounded-full bg-white/[.045] blur-3xl"/>
          <div className="relative grid gap-9 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <p className="mb-2 text-[9px] font-bold tracking-[.28em] text-[#9299a4]">SELL WITH NULL</p>
              <h2 className="text-2xl font-black leading-snug sm:text-3xl">عندك سلعة؟ <span className="silver-text">اعرضها بنفسك.</span></h2>
              <p className="mt-3 max-w-md text-sm leading-7 text-[#9299a4]">جهّز تفاصيل إعلانك، حدّد السعر ووسيلة التواصل، وخلي عرضك يوصل للمهتمين.</p>
              <a href="#categories" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#d9dde4] px-5 py-3 text-sm font-extrabold text-[#101216] transition hover:bg-white">تعرّف على الأقسام <ArrowUpLeft size={16}/></a>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Layers3, title: "تفاصيل واضحة", desc: "اسم المنتج ووصفه وسعره" },
                { icon: MessageCircle, title: "تواصل مباشر", desc: "وسيلة تواصل يحددها البائع" },
                { icon: Compass, title: "قسم مناسب", desc: "وصول أسهل للمهتمين" },
                { icon: Zap, title: "تجربة بسيطة", desc: "خطوات مرتبة بدون تعقيد" }
              ].map((step) => <div key={step.title} className="step-card rounded-2xl p-4">
                <step.icon size={18} className="mb-4 text-[#c6ccd5]"/>
                <p className="text-sm font-bold">{step.title}</p>
                <p className="mt-1 text-[11px] leading-5 text-[#858c97]">{step.desc}</p>
              </div>)}
            </div>
          </div>
        </div>
      </section>

      <section id="safety" className="shell mt-5 scroll-mt-28">
        <div className="safety-panel flex flex-col gap-3 rounded-2xl p-5 sm:flex-row sm:items-center">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[.04]"><ShieldCheck className="text-[#c6ccd5]" size={20}/></span>
          <div>
            <h3 className="text-sm font-bold">ضوابط النشر والاستخدام</h3>
            <p className="mt-1 text-xs leading-6 text-[#858c97]">تخضع الإعلانات لمراجعة المنصة. يُحظر الاحتيال والبرمجيات الضارة واستهداف حسابات أو أرقام الآخرين أو تعطيلها.</p>
          </div>
          <span className="sm:mr-auto inline-flex items-center gap-1.5 text-[10px] text-[#aeb5bf]"><Check size={13}/> بيئة أكثر وضوحاً</span>
        </div>
      </section>

      <footer className="shell mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/[.08] py-7 text-center sm:flex-row sm:text-right">
        <div className="text-[11px] font-bold tracking-[.2em] text-[#aeb5bf]">NULL MARKET</div>
        <p className="text-[10px] text-[#686f7a]">© 2026 NULL MARKET. ALL RIGHTS RESERVED.</p>
      </footer>

      {commandOpen && <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[18vh] backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) setCommandOpen(false); }}>
        <div className="command-panel w-full max-w-lg overflow-hidden rounded-2xl">
          <div className="flex items-center gap-3 border-b border-white/[.08] px-4 py-4">
            <Search size={18} className="text-[#aab1bc]"/>
            <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="ابحث عن قسم..." className="w-full bg-transparent text-sm outline-none placeholder:text-[#737a85]"/>
            <button onClick={() => setCommandOpen(false)} className="rounded-md border border-white/10 px-2 py-1 text-[10px] text-[#9ca3ad]">ESC</button>
          </div>
          <div className="p-2">
            <p className="px-3 py-2 text-[9px] font-bold tracking-[.2em] text-[#737b86]">الأقسام</p>
            {filtered.map((item) => <button key={item.title} onClick={() => { setQuery(item.title); setCommandOpen(false); document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" }); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-right text-sm text-[#d8dce3] transition hover:bg-white/[.07]">
              <item.icon size={16} className="text-[#aeb5bf]"/>{item.title}<ChevronLeft size={15} className="mr-auto text-[#737b86]"/>
            </button>)}
            {filtered.length === 0 && <p className="px-3 py-5 text-center text-xs text-[#858c97]">لا توجد نتائج.</p>}
          </div>
          <div className="border-t border-white/[.08] px-4 py-3 text-[10px] text-[#737b86]">اكتب اسم القسم للوصول إليه بسرعة</div>
        </div>
      </div>}
    </main>
  );
}
