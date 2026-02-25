"use client";

import { motion } from "framer-motion";
import { Instagram, Send, Globe, ArrowUpRight, Phone, Sun, Moon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useTheme } from "next-themes";
import { useForm } from "react-hook-form";

const LINKS = [
  { title: "Telegram Blog", href: "https://t.me/uhaydarov_off", icon: Send, note: "@uhaydarov_off" },
  { title: "Instagram", href: "https://instagram.com/uhaydarov.off", icon: Instagram, note: "@uhaydarov.off" },
  { title: "Telegram Portfolio", href: "https://t.me/uhdesign_portfolio", icon: Send, note: "Works" },
  { title: "Behance", href: "https://behance.net/khaydarov_off", icon: ArrowUpRight, note: "Case studies" },
  { title: "Pinterst", href: "https://pin.it/4cNgKLbhc", icon: ArrowUpRight, note: "Case studies" },
];

// Portfolio rasmlar: public/portfolio ichiga rasm qo‘yasiz
const PROJECTS = [
  { title: "Branding Concept", tag: "Branding", img: "/portfolio/p1.jpg", href: "https://behance.net/khaydarov_off" },
  { title: "UI Kit", tag: "UI/UX", img: "/portfolio/p2.jpg", href: "https://behance.net/khaydarov_off" },
  { title: "Landing Page", tag: "Web", img: "/portfolio/p3.jpg", href: "https://t.me/uhdesign_portfolio" },
  { title: "Poster Design", tag: "Design", img: "/portfolio/p4.jpg", href: "https://instagram.com/uhaydarov.off" },
];

type ContactForm = { name: string; email: string; message: string };

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  const isDark = theme === "dark";
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="rounded-2xl border border-zinc-800 bg-zinc-900/40 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-900 transition
                 dark:border-zinc-800 dark:bg-zinc-900/40
                 light:border-zinc-300 light:bg-white/60 light:text-zinc-800"
      aria-label="Toggle theme"
      type="button"
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

function useParallax(max = 10) {
  const [v, setV] = useState({ x: 0, y: 0 });
  const onMove = (e: React.MouseEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setV({ x: px * max, y: py * max });
  };
  const onLeave = () => setV({ x: 0, y: 0 });
  return { v, onMove, onLeave };
}

export default function Page() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 700); // loader duration
    return () => clearTimeout(t);
  }, []);

  const { v, onMove, onLeave } = useParallax(12);

  // Contact (Formspree) — keyin sizga form link beraman
  const formspreeUrl = "https://formspree.io/f/YOUR_FORM_ID";

  const { register, handleSubmit, reset, formState } = useForm<ContactForm>({ defaultValues: { name: "", email: "", message: "" } });
  const [sent, setSent] = useState<null | "ok" | "err">(null);

  const onSubmit = async (data: ContactForm) => {
    setSent(null);
    try {
      const res = await fetch(formspreeUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("failed");
      setSent("ok");
      reset();
    } catch {
      setSent("err");
    }
  };

  // Theme-aware classes (light mode chiroyli bo‘lishi uchun)
  const bg = "bg-zinc-950 text-zinc-50 dark:bg-zinc-950 dark:text-zinc-50 light:bg-zinc-50 light:text-zinc-950";

  return (
    <main className={`min-h-screen ${bg}`}>
      {/* Loader */}
      {!ready && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="mx-auto h-14 w-14 rounded-3xl bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
            <p className="mt-4 text-sm text-zinc-300">Loading…</p>
          </motion.div>
        </div>
      )}

      {/* Background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-36 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -bottom-44 right-10 h-[520px] w-[520px] rounded-full bg-fuchsia-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 py-14">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
            <div className="leading-tight">
              <p className="text-sm text-zinc-300 dark:text-zinc-300 light:text-zinc-600">Portfolio</p>
              <p className="font-semibold">Umidjon Haydarov</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href="#contact"
              className="rounded-2xl border border-zinc-800 bg-zinc-900/40 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-900 transition
                         light:border-zinc-300 light:bg-white/60 light:text-zinc-800 light:hover:bg-white"
            >
              Bog‘lanish
            </a>
          </div>
        </motion.header>

        {/* Hero */}
        <section className="mt-16 grid gap-8 md:grid-cols-2 md:items-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65, delay: 0.05 }}>
            <p className="text-zinc-300 dark:text-zinc-300 light:text-zinc-600">Salom 👋 Men</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">Umidjon Haydarov</h1>
            <p className="mt-4 text-lg text-zinc-300 dark:text-zinc-300 light:text-zinc-700">
              Minimal va zamonaviy vizual yechimlar. Portfolio, linklar va aloqa — barchasi bitta joyda.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#links"
                className="rounded-2xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-3 text-sm font-medium hover:opacity-90 transition"
              >
                Linklar
              </a>
              <a
                href="#portfolio"
                className="rounded-2xl border border-zinc-800 bg-zinc-900/40 px-5 py-3 text-sm text-zinc-200 hover:bg-zinc-900 transition
                           light:border-zinc-300 light:bg-white/60 light:text-zinc-800 light:hover:bg-white"
              >
                Portfolio
              </a>
              <a
                href="#contact"
                className="rounded-2xl border border-zinc-800 bg-zinc-900/40 px-5 py-3 text-sm text-zinc-200 hover:bg-zinc-900 transition
                           light:border-zinc-300 light:bg-white/60 light:text-zinc-800 light:hover:bg-white"
              >
                Aloqa
              </a>
            </div>
          </motion.div>

          {/* Parallax info card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{ transform: `perspective(900px) rotateX(${(-v.y).toFixed(2)}deg) rotateY(${(v.x).toFixed(2)}deg)` }}
            className="rounded-3xl border border-zinc-800 bg-zinc-900/30 p-6 backdrop-blur will-change-transform
                       hover:bg-zinc-900/40 transition
                       light:border-zinc-300 light:bg-white/60"
          >
            <p className="text-sm text-zinc-300 dark:text-zinc-300 light:text-zinc-600">Qisqa info</p>
            <div className="mt-4 grid gap-3 text-sm">
              <div className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-950/40 px-4 py-3
                              light:border-zinc-200 light:bg-white/70">
                <span className="text-zinc-300 dark:text-zinc-300 light:text-zinc-600">Yo‘nalish</span>
                <span className="font-medium">UI/UX • Branding</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-950/40 px-4 py-3
                              light:border-zinc-200 light:bg-white/70">
                <span className="text-zinc-300 dark:text-zinc-300 light:text-zinc-600">Joylashuv</span>
                <span className="font-medium">Toshkent</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-zinc-950/40 px-4 py-3
                              light:border-zinc-200 light:bg-white/70">
                <span className="text-zinc-300 dark:text-zinc-300 light:text-zinc-600">Status</span>
                <span className="font-medium text-emerald-400">Available</span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Links */}
        <section id="links" className="mt-16">
          <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xl font-semibold">
            Linklar
          </motion.h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {LINKS.map((l, i) => {
              const Icon = l.icon;
              return (
                <motion.a
                  key={l.title}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  whileHover={{ y: -2 }}
                  className="group flex items-center justify-between rounded-3xl border border-zinc-800 bg-zinc-900/30 p-5 backdrop-blur hover:bg-zinc-900/50 transition
                             light:border-zinc-200 light:bg-white/70"
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-2xl bg-zinc-950/40 border border-zinc-800
                                    group-hover:scale-105 transition
                                    light:border-zinc-200 light:bg-white">
                      <Icon className="h-5 w-5 text-zinc-200 light:text-zinc-800" />
                    </div>
                    <div>
                      <p className="font-medium">{l.title}</p>
                      <p className="text-xs text-zinc-400 light:text-zinc-600">{l.note}</p>
                    </div>
                  </div>

                  <ArrowUpRight className="h-5 w-5 text-zinc-400 group-hover:text-zinc-200 transition light:text-zinc-600" />
                </motion.a>
              );
            })}
          </div>
        </section>

        {/* Portfolio Grid */}
        <section id="portfolio" className="mt-16">
          <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xl font-semibold">
            Portfolio
          </motion.h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {PROJECTS.map((p, i) => (
              <motion.a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                whileHover={{ y: -3 }}
                className="group overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/30 backdrop-blur hover:bg-zinc-900/50 transition
                           light:border-zinc-200 light:bg-white/70"
              >
                <div className="relative h-44">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-[1.03]"
                    style={{ backgroundImage: `url(${p.img})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                    <div>
                      <p className="text-sm font-semibold">{p.title}</p>
                      <p className="text-xs text-zinc-300">{p.tag}</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-zinc-200" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          <p className="mt-3 text-xs text-zinc-400 light:text-zinc-600">
            Rasmlar uchun: <b>public/portfolio</b> ichiga <b>p1.jpg, p2.jpg, p3.jpg, p4.jpg</b> qo‘ying.
          </p>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16">
          <motion.h2 initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-xl font-semibold">
            Bog‘lanish
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-5 rounded-3xl border border-zinc-800 bg-zinc-900/30 p-6 backdrop-blur
                       light:border-zinc-200 light:bg-white/70"
          >
            <div className="flex flex-wrap gap-3">
              <a
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-5 py-3 text-sm font-medium hover:opacity-90 transition"
                href="https://t.me/haydarov_0ff"
                target="_blank"
                rel="noreferrer"
              >
                <Send className="h-4 w-4" /> Telegram
              </a>

              <a
                className="inline-flex items-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-950/40 px-5 py-3 text-sm text-zinc-200 hover:bg-zinc-900 transition
                           light:border-zinc-200 light:bg-white light:text-zinc-800"
                href="tel:+998901234567"
              >
                <Phone className="h-4 w-4" /> Qo‘ng‘iroq
              </a>
            </div>

            {/* Contact form */}
            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 grid gap-3">
              <div className="grid gap-3 md:grid-cols-2">
                <input
                  {...register("name", { required: true })}
                  placeholder="Ism"
                  className="rounded-2xl border border-zinc-800 bg-zinc-950/40 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500
                             light:border-zinc-200 light:bg-white"
                />
                <input
                  {...register("email", { required: true })}
                  placeholder="Email"
                  className="rounded-2xl border border-zinc-800 bg-zinc-950/40 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500
                             light:border-zinc-200 light:bg-white"
                />
              </div>

              <textarea
                {...register("message", { required: true })}
                placeholder="Xabar"
                rows={5}
                className="rounded-2xl border border-zinc-800 bg-zinc-950/40 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500
                           light:border-zinc-200 light:bg-white"
              />

              <button
                disabled={formState.isSubmitting}
                className="w-fit rounded-2xl bg-zinc-50 px-5 py-3 text-sm font-medium text-zinc-900 hover:opacity-90 disabled:opacity-60 transition
                           dark:bg-zinc-50 dark:text-zinc-900
                           light:bg-zinc-900 light:text-white"
                type="submit"
              >
                {formState.isSubmitting ? "Yuborilyapti…" : "Xabar yuborish"}
              </button>

              {sent === "ok" && <p className="text-sm text-emerald-400">✅ Xabar yuborildi!</p>}
              {sent === "err" && <p className="text-sm text-red-400">❌ Xatolik. Keyinroq urinib ko‘ring.</p>}

              <p className="text-xs text-zinc-400 light:text-zinc-600">
                Form ishlashi uchun Formspree kerak: `YOUR_FORM_ID` ni o‘zingiznikiga almashtirasiz.
              </p>
            </form>
          </motion.div>
        </section>

        <footer className="mt-16 border-t border-zinc-800 pt-8 text-sm text-zinc-400 light:border-zinc-200 light:text-zinc-600">
          © {new Date().getFullYear()} Umidjon Haydarov — Minimal portfolio
        </footer>
      </div>
    </main>
  );
}