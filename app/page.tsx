'use client'

import { motion, useInView } from 'framer-motion'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Crown,
  MapPin,
  Phone,
  ScanSearch,
  ShieldCheck,
  SmilePlus,
  Sparkles,
  Stethoscope,
  Star,
  Trees,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

const services = [
  { title: 'Ортодонтия', icon: Crown, description: 'Брекеты и современные методы коррекции улыбки.' },
  { title: 'Ортопедия', icon: ShieldCheck, description: 'Коронки, виниры и восстановление функций зубов.' },
  { title: 'Хирургия', icon: Stethoscope, description: 'Удаление и хирургические вмешательства любой сложности.' },
  { title: 'Имплантация', icon: Sparkles, description: 'Точная имплантация с комфортной реабилитацией.' },
  { title: 'КТ зубов', icon: ScanSearch, description: 'Точная диагностика с современными 3D снимками.' },
  { title: 'Детская стоматология', icon: Trees, description: 'Комфортное лечение для самых юных пациентов.' },
  { title: 'Неотложка', icon: Clock3, description: 'Помощь ночью и в выходные без лишнего стресса.' },
  { title: 'Отбеливание', icon: Sparkles, description: 'Безопасное осветление с естественным результатом.' },
  { title: 'Консультация', icon: CalendarDays, description: 'Бесплатный первичный осмотр и план лечения.' },
]

const whyUs = [
  { title: 'Круглосуточно 24/7', text: 'Работаем ночью, в праздники и выходные без перерывов.', icon: Clock3 },
  { title: 'Детская и взрослая', text: 'Комфортный приём для всей семьи в одном месте.', icon: Trees },
  { title: 'КТ диагностика', text: 'Высокоточная диагностика для точного и быстрого лечения.', icon: ScanSearch },
  { title: 'Рассрочка «Лечи сейчас»', text: 'Берём лечение в удобный формат оплаты поэтапно.', icon: ShieldCheck },
]

const pricing = [
  { title: 'Консультация', price: 'Бесплатно', badge: 'Первичный осмотр', highlight: false },
  { title: 'Лечение кариеса', price: 'от 8 000 ₸', badge: 'Популярно', highlight: true },
  { title: 'Имплантация', price: 'от 150 000 ₸', badge: 'Под ключ', highlight: false },
]

const reviews = [
  {
    name: 'Айнур',
    text: 'Очень быстро помогли ночью с острой болью. Всё сделали бережно и понятно объяснили дальнейший план.',
  },
  {
    name: 'Динара',
    text: 'Поставили брекеты и уже вижу, как меняется улыбка. Персонал очень внимательный и деликатный.',
  },
  {
    name: 'Бакыт',
    text: 'Имплантация прошла спокойно, а послеоперационный уход был на высоте. Спасибо за качественную работу.',
  },
]

const faqs = [
  { question: 'Как записаться на приём?', answer: 'Оставьте заявку в WhatsApp или нажмите кнопку «Записаться». Мы свяжемся в кратчайшие сроки.' },
  { question: 'Есть ли рассрочка?', answer: 'Да, у нас доступна удобная рассрочка для лечения и имплантации по программе «Лечи сейчас». ' },
  { question: 'Принимаете ли детей?', answer: 'Да, мы лечим детей с заботой и комфортом, подбирая мягкий подход для каждого возраста.' },
  { question: 'Помогаете ли ночью?', answer: 'Да, мы оказываем неотложную помощь 24/7, включая ночные часы и выходные.' },
  { question: 'Сколько занимает КТ?', answer: 'Процедура занимает короткое время, а результат вы получаете быстро для точной диагностики.' },
]

const stats = [
  { value: 356, label: 'Оценок' },
  { value: 4.9, label: 'Рейтинг' },
  { value: 24, label: 'Часов' },
  { value: 2, label: 'Категории' },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1200
    const startTime = performance.now()

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(start + (value - start) * eased))
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [inView, value])

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl font-semibold text-white">{display}{suffix ?? ''}</div>
      <div className="mt-2 text-sm text-slate-300">{suffix ? 'Рейтинг' : 'Оценок'}</div>
    </div>
  )
}

function Section({ children, className = '', id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <section id={id} className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </section>
  )
}

function FadeUp({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function openMap() {
  window.location.href = '2gis://geo/70000001079911508'
  setTimeout(() => window.open('https://2gis.kz/shymkent/firm/70000001079911508', '_blank'), 1500)
}

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0)

  const heroServices = useMemo(
    () => ['Ортодонтия', 'Имплантация', 'КТ зубов', 'Неотложка 24/7', 'Детская стоматология'],
    [],
  )

  return (
    <main className="min-h-screen bg-softBg text-ink">
      <header className="sticky top-0 z-50 border-b border-white/60 bg-white/70 backdrop-blur-xl">
        <Section className="flex items-center justify-between py-4">
          <div>
            <p className="font-display text-xl font-semibold text-navy">Dr. Jaqypbek 24/7</p>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="transition hover:text-primary">Услуги</a>
            <a href="#about" className="transition hover:text-primary">О клинике</a>
            <a href="#reviews" className="transition hover:text-primary">Отзывы</a>
            <a href="#faq" className="transition hover:text-primary">FAQ</a>
            <a href="#contact" className="transition hover:text-primary">Контакты</a>
          </nav>
          <a href="#contact" className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:scale-[1.02]">
            Записаться
          </a>
        </Section>
      </header>

      <section className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-6 lg:px-8 lg:pt-16">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(26,111,232,0.18),_transparent_45%),radial-gradient(circle_at_80%_20%,_rgba(0,200,150,0.15),_transparent_35%)]" />
        <Section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <FadeUp className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-4 py-2 text-sm font-medium text-primary shadow-sm">
              <CheckCircle2 size={16} /> {"Круглосуточная стоматология • Шымкент"}
            </div>
            <h1 className="font-display text-4xl font-semibold leading-tight text-navy sm:text-5xl lg:text-6xl">
              Улыбка, которой вы достойны
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              Стоматология для взрослых и детей. Работаем круглосуточно в Шымкенте. Лечи сейчас — плати потом.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="https://wa.me/77054548040" target="_blank" className="inline-flex items-center justify-center gap-2 rounded-full bg-mint px-6 py-3.5 font-semibold text-white shadow-lg shadow-mint/25 transition hover:scale-[1.02]">
                <Phone size={18} /> Записаться в WhatsApp
              </a>
              <a href="#services" className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/20 bg-white px-6 py-3.5 font-semibold text-primary transition hover:scale-[1.02]">
                Наши услуги <ArrowRight size={18} />
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              {heroServices.map((service) => (
                <div key={service} className="rounded-full border border-slate-200 bg-white/85 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
                  {service}
                </div>
              ))}
            </div>
            <div className="mt-8 grid gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-soft sm:grid-cols-4">
              <div>
                <p className="text-sm font-semibold text-navy">Взрослые и дети</p>
                <p className="text-sm text-slate-500">Комфортный подход</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-navy">Круглосуточно</p>
                <p className="text-sm text-slate-500">24/7 без выходных</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-navy">КТ диагностика</p>
                <p className="text-sm text-slate-500">Точная оценка</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-navy">Рассрочка</p>
                <p className="text-sm text-slate-500">Лечи сейчас</p>
              </div>
            </div>
          </FadeUp>

          <FadeUp className="relative">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative overflow-hidden rounded-[32px] border border-white/70 bg-gradient-to-br from-primary via-primary to-[#0f4fae] p-6 text-white shadow-soft"
            >
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-blue-100">Premium clinic</p>
                    <h2 className="mt-2 font-display text-3xl font-semibold">Светлая улыбка начинается здесь</h2>
                  </div>
                  <div className="rounded-2xl bg-white/15 p-3"><SmilePlus size={28} /></div>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {['Лечение под контролем', 'Современная техника', 'Комфортный приём', 'Безопасная диагностика'].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
                      <p className="text-sm font-medium">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 rounded-2xl bg-white/15 p-5 backdrop-blur">
                  <p className="text-sm text-blue-100">Промо</p>
                  <p className="mt-2 text-xl font-semibold">«Взрослое, детское лечение круглосуточно. Лечи сейчас, плати потом»</p>
                </div>
              </div>
            </motion.div>
          </FadeUp>
        </Section>
      </section>

      <section className="bg-navy py-10 text-white">
        <Section>
          <div className="grid gap-6 md:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="rounded-2xl border border-white/10 bg-white/10 p-6 text-center"
              >
                <div className="text-3xl font-semibold">{stat.value}{stat.label === 'Рейтинг' ? '★' : stat.label === 'Часов' ? '/7' : ''}</div>
                <p className="mt-2 text-sm text-slate-300">{stat.label === 'Часов' ? 'Работаем 24/7' : stat.label}</p>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      <Section id="services" className="py-20">
        <FadeUp className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Услуги</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">Полный спектр стоматологической помощи</h2>
          <p className="mt-4 text-lg text-slate-600">От профилактики до сложной имплантации — всё в одном месте и без лишней суеты.</p>
        </FadeUp>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -8, scale: 1.01 }}
                className="rounded-[24px] border border-slate-200 bg-white p-7 shadow-soft"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-navy">{service.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
              </motion.article>
            )
          })}
        </div>
      </Section>

      <Section id="about" className="pb-20">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <FadeUp className="rounded-[28px] bg-white p-8 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Почему мы</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy">Комфорт, точность и забота в каждом приёме</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">Мы сочетаем современную диагностику, бережное лечение и круглосуточную доступность, чтобы вы чувствовали себя спокойно и уверенно.</p>
          </FadeUp>
          <div className="grid gap-4 sm:grid-cols-2">
            {whyUs.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-soft"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint/10 text-mint">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-navy">{item.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </Section>

      <Section className="pb-20">
        <FadeUp className="rounded-[32px] bg-gradient-to-br from-primary to-[#0f4fae] p-8 text-white shadow-soft lg:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Цены</p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Прозрачные пакеты лечения</h2>
              <p className="mt-4 text-lg leading-8 text-blue-50">Выбирайте удобный формат стоматологической помощи без скрытых платежей.</p>
            </div>
            <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">Лицензия № 23028015</div>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pricing.map((item) => (
              <div key={item.title} className={`rounded-[24px] border p-6 ${item.highlight ? 'border-mint bg-white text-navy shadow-soft' : 'border-white/20 bg-white/10 text-white'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className={`text-sm font-semibold ${item.highlight ? 'text-primary' : 'text-blue-100'}`}>{item.badge}</p>
                    <h3 className="mt-2 text-xl font-semibold">{item.title}</h3>
                  </div>
                  {item.highlight ? <div className="rounded-full bg-mint/15 p-2 text-mint"><Star size={18} /></div> : null}
                </div>
                <p className={`mt-8 text-3xl font-semibold ${item.highlight ? 'text-navy' : 'text-white'}`}>{item.price}</p>
              </div>
            ))}
          </div>
        </FadeUp>
      </Section>

      <Section id="reviews" className="pb-20">
        <FadeUp className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Отзывы</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">Те, кто уже доверил нам улыбку</h2>
        </FadeUp>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="rounded-[24px] border border-slate-200 bg-white p-7 shadow-soft"
            >
              <div className="flex items-center gap-1 text-mint">
                {Array.from({ length: 5 }).map((_, i) => (<Star key={i} size={16} fill="currentColor" />))}
              </div>
              <p className="mt-5 leading-8 text-slate-600">«{review.text}»</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">{review.name[0]}</div>
                <div>
                  <p className="font-semibold text-navy">{review.name}</p>
                  <p className="text-sm text-slate-500">Пациент клиники</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section id="faq" className="pb-20">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <FadeUp>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">FAQ</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">Частые вопросы пациентов</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">Если вы не нашли ответ, напишите в WhatsApp — мы подскажем самое удобное решение.</p>
          </FadeUp>
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div key={faq.question} className="overflow-hidden rounded-[20px] border border-slate-200 bg-white shadow-sm">
                  <button className="flex w-full items-center justify-between px-6 py-5 text-left" onClick={() => setOpenFaq(isOpen ? -1 : index)}>
                    <span className="text-lg font-semibold text-navy">{faq.question}</span>
                    {isOpen ? <X size={18} className="text-primary" /> : <ChevronDown size={18} className="text-primary" />}
                  </button>
                  {isOpen ? <div className="border-t border-slate-100 px-6 py-5 text-slate-600">{faq.answer}</div> : null}
                </div>
              )
            })}
          </div>
        </div>
      </Section>

      <Section id="contact" className="pb-20">
        <FadeUp className="rounded-[32px] bg-gradient-to-br from-navy via-[#0e2443] to-primary p-8 text-white shadow-soft lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Контакты</p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">Запишитесь на приём сегодня</h2>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-blue-50">Мы готовы помочь в любой момент — ночью, днём и в праздники. Ваша улыбка всегда в приоритете.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="https://wa.me/77054548040" target="_blank" className="inline-flex items-center justify-center gap-2 rounded-full bg-mint px-6 py-3.5 font-semibold text-white transition hover:scale-[1.02]">
                  <Phone size={18} /> WhatsApp
                </a>
                <a href="tel:+77054548040" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3.5 font-semibold text-white transition hover:scale-[1.02]">
                  <Phone size={18} /> +7 (705) 454-80-40
                </a>
              </div>
            </div>
            <div className="rounded-[24px] border border-white/20 bg-white/10 p-6 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15"><MapPin size={18} /></div>
                <div>
                  <p className="text-sm text-blue-100">Адрес</p>
                  <p className="font-semibold">Микрорайон Нурсат 2, 29/4 к5, Шымкент</p>
                </div>
              </div>
              <button onClick={openMap} className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02]">
                <MapPin size={16} /> Открыть на 2GIS
              </button>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/10 p-4 text-sm text-blue-50">
                <p className="font-medium text-white">Лицензия</p>
                <p className="mt-1">№ 23028015 от 27.12.23</p>
              </div>
            </div>
          </div>
        </FadeUp>
      </Section>

      <footer className="bg-navy py-10 text-slate-300">
        <Section className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-display text-xl font-semibold text-white">Dr. Jaqypbek 24/7</p>
            <p className="mt-2 text-sm">Шымкент, Казахстан</p>
          </div>
          <div className="flex flex-wrap gap-5 text-sm">
            <a href="#services" className="transition hover:text-white">Услуги</a>
            <a href="#about" className="transition hover:text-white">О клинике</a>
            <a href="#reviews" className="transition hover:text-white">Отзывы</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
          </div>
          <div className="text-sm">
            <p>Лицензия № 23028015</p>
            <p className="mt-1">© 2025 Dr. Jaqypbek 24/7 · Шымкент</p>
          </div>
        </Section>
      </footer>
    </main>
  )
}
