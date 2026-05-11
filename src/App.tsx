import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Layout, BarChart, TrendingUp, Briefcase, Zap, Moon, Cpu } from "lucide-react";

/**
 * Slide Types and Content Data
 */
const slides = [
  {
    id: 1,
    layout: "cover",
    header: "中央财经大学 · 行为金融学",
    title: "从商业思维看",
    subtitle: "资产配置",
    footer: "本节指导老师：王雪诗，高言",
    page: "01"
  },
  {
    id: 2,
    layout: "list",
    tag: "开场",
    title: "课程目标",
    intro: "今天我们训练的不是“预测明天涨跌”，而是建立一套可迁移的决策系统。",
    items: [
      { text: "用商业思维重新理解资产配置：资源如何分配，风险如何控制，长期如何复利", icon: Briefcase },
      { text: "用行为金融学解释：为什么聪明人也会做出糟糕投资决策", icon: Zap },
      { text: "用科技公司案例检验：当叙事、估值与资本开支同时变化时，如何判断真实价值", icon: Cpu }
    ],
    outro: "课堂节奏：先建立框架，再用案例检验，最后由学生完成迁移应用。",
    page: "02"
  },
  {
    id: 3,
    layout: "section",
    tag: "第一节课 · 45 分钟",
    title: "装载认知操作系统",
    subtitle: "引出行为金融学的核心病灶",
    page: "03"
  },
  {
    id: 4,
    layout: "quote",
    tag: "开场",
    title: "一个不舒适的问题",
    text: "面对同样的不确定性，为什么有些人像经营公司一样配置资产，而有些人像追逐报价一样消耗自己？",
    page: "04"
  },
  {
    id: 5,
    layout: "stat",
    tag: "A 组 · 个人投资者",
    value: "600%",
    label: "年换手率",
    desc: "A股散户平均持股周期不足 3 个月，长期跑输指数",
    page: "05",
    color: "text-red-500"
  },
  {
    id: 6,
    layout: "grid-cards",
    tag: "B 组 · 企业经营者",
    title: "长期持有者的答案",
    cards: [
      { value: "15 年+", name: "段永平", desc: "持有网易" },
      { value: "30 年+", name: "巴菲特", desc: "持有可口可乐" },
      { value: "10 年+", name: "张磊", desc: "首轮投资京东" }
    ],
    page: "06"
  },
  {
    id: 7,
    layout: "big-header",
    tag: "框架思考",
    large: "你不是投资者",
    accent: "你是科技公司的 CEO",
    small: "每一个资产配置决策，都是一家虚拟科技公司的经营决策",
    page: "07"
  },
  {
    id: 8,
    layout: "table",
    tag: "第一节",
    title: "投资行为的商业映射",
    desc: "把抽象的投资动作，转化成可理解的公司经营动作。",
    rows: [
      ["买入一只股票", "将研发预算投入一条新产品线", "这条线未来能否创造自由现金流？"],
      ["卖出一项资产", "关停一个 ROI 为负的业务线", "证伪的是价格，还是商业逻辑？"],
      ["长期持有不动", "对核心业务保持战略定力", "护城河是否仍然存在？"],
      ["追涨杀跌", "今天学竞品做电商，明天学竞品做直播", "是否偏离核心用户与核心能力？"],
      ["看K线做决策", "根据今天的 DAU 波动推翻产品战略", "短期指标是否误导长期战略？"]
    ],
    headers: ["你以为你在做的事", "实际上等价于", "关键问题"],
    page: "09"
  },
  {
    id: 9,
    layout: "list-modern",
    tag: "第一节",
    title: "资产配置 = 资源配置",
    intro: "公司经营的第一原则：资源永远稀缺。",
    items: [
      "仓位不是情绪表达，而是资源投票",
      "现金不是“没买”，而是战略弹药",
      "分散不是平均主义，而是产品组合管理",
      "持有不是躺平，而是持续验证商业逻辑"
    ],
    page: "10"
  },
  {
    id: 10,
    layout: "list-modern",
    tag: "第一节",
    title: "产品矩阵：三类资产",
    intro: "把投资组合拆成一家科技公司的产品组合。",
    items: [
      "现金牛产品：成熟、稳定、低 CapEx、持续贡献自由现金流",
      "明星产品：高成长、高投入、高波动，承担第二增长曲线",
      "MVP 测试项目：小仓位验证假设，跑通 PMF 后再追加资源"
    ],
    page: "11"
  },
  {
    id: 11,
    layout: "detail-card",
    tag: "产品矩阵 · 资产映射",
    category: "Cash Cow",
    title: "现金牛资产",
    main: "低 CapEx，持续产生自由现金流——组合的弹药库",
    rep: "代表资产：腾讯核心社交 · 公用事业型红利股",
    feature: "特征：高护城河 · 宽容错空间 · 持续分红",
    page: "10",
    color: "border-green-500"
  },
  {
    id: 12,
    layout: "detail-card",
    tag: "产品矩阵 · 资产映射",
    category: "Star",
    title: "明星资产",
    main: "高仓位、高风险——组合的第二增长曲线",
    rep: "代表资产：AI 算力核心卡位者 · 新技术商业化前夕赛道",
    feature: "特征：高波动 · 高成长 · 需要战略定力",
    page: "11",
    color: "border-blue-500"
  },
  {
    id: 13,
    layout: "detail-card",
    tag: "产品矩阵 · 资产映射",
    category: "MVP Test",
    title: "MVP 观察仓",
    main: "不做全押，小注验证——等 PMF 跑通再追加资源",
    rep: "代表资产：逻辑尚未被市场证实的新赛道观察仓",
    feature: "核心原则：极小仓位建立观察哨，用数据说话",
    page: "12",
    color: "border-orange-500"
  },
  {
    id: 14,
    layout: "quote",
    tag: "第一节",
    title: "行为金融学出场",
    text: "这家公司为什么总是经营失败？",
    page: "15"
  },
  {
    id: 15,
    layout: "dual-pathology",
    tag: "病症一",
    title: "沉没成本谬误 + 禀赋效应",
    left: { label: "散户病灶", text: "买入价 50 元，跌到 20 元，死活不割——等回本再说" },
    right: { label: "CEO 视角", text: "这相当于一个 PM 去年烧了 2000 万研发用户不买账的功能，今年还要继续烧，因为回不了本不甘心" },
    page: "13"
  },
  {
    id: 16,
    layout: "dual-pathology",
    tag: "病症二",
    title: "过度交易 · Action Bias",
    left: { label: "散户病灶", text: "每天盯着 K 线，感觉不操作就在亏钱，高频买卖" },
    right: { label: "CEO 视角", text: "这相当于一个 PM 每天看 DAU 波动就推翻底层架构——微信的成立，恰恰因为核心产品逻辑十几年未被动摇" },
    page: "14"
  },
  {
    id: 17,
    layout: "dual-pathology",
    tag: "病症三",
    title: "羊群效应 · Herd Behavior",
    left: { label: "散户病灶", text: "2021 年追茅台，2022 年追宁德，2024 年追 AI——每次都在高位接盘" },
    right: { label: "CEO 视角", text: "这相当于一家公司看到竞品做直播带货就立刻跟进，从不问：这个功能对核心用户解决了什么痛点" },
    page: "15"
  },
  {
    id: 18,
    layout: "vs-comparison",
    tag: "三个病症的共同根源",
    left: { title: "报价思维", items: ["盯着股价涨跌做决策", "买入后每天关注价格波动", "把下跌等同于亏损信号", "用今天的估价管理十年资产"] },
    right: { title: "所有者思维", items: ["盯着商业模式做决策", "买入后关注自由现金流变化", "把下跌等同于买入机会", "用十年护城河管理今天仓位"] },
    page: "16"
  },
  {
    id: 19,
    layout: "academic",
    tag: "预告 · 第三节课展示",
    author: "Benartzi & Thaler (1993)",
    title: "长期目标的巨人，短期感受的奴隶",
    main: "即使是长期投资者，实际上也在用 1 年期的心理账户评估组合",
    footer: "具体的论文内容——第三节课，请同学们来讲",
    page: "17"
  },
  {
    id: 20,
    layout: "big-header",
    tag: "",
    large: "你现在是这家虚拟科技公司的",
    accent: "CEO",
    small: "第二节课，用三个真实商业案例，检验你的 CEO 能力",
    page: "18"
  },
  {
    id: 21,
    layout: "break",
    title: "休息 10 分钟",
    subtitle: "第二节课即将开始",
    page: "19"
  }
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    if (index < slides.length - 1) {
      setDirection(1);
      setIndex((i) => i + 1);
    }
  }, [index]);

  const prevSlide = useCallback(() => {
    if (index > 0) {
      setDirection(-1);
      setIndex((i) => i - 1);
    }
  }, [index]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide]);

  const slide = slides[index];

  return (
    <div 
      className="relative w-full h-screen overflow-hidden bg-black text-white font-sans flex flex-col items-center justify-center cursor-default selection:bg-blue-500/30"
      onClick={(e) => {
        const x = e.clientX;
        const w = window.innerWidth;
        if (x > w * 0.7) nextSlide();
        else if (x < w * 0.3) prevSlide();
      }}
    >
      {/* Ambient Mesh Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />

      {/* Top Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-white/5 z-50">
        <motion.div 
          initial={false}
          animate={{ width: `${((index + 1) / slides.length) * 100}%` }}
          className="h-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.6)]" 
        />
      </div>

      {/* Navigation Header */}
      <header className="absolute top-0 left-0 w-full flex justify-between items-center px-12 pt-12 z-40 pointer-events-none">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-900/20">
            <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
          </div>
          <span className="text-xs font-bold tracking-[0.2em] text-white/40 uppercase">Behavioral Finance</span>
        </div>
        <div className="text-sm font-medium tracking-wider text-white/60 tabular-nums pointer-events-auto">
          <span className="text-white">{index + 1 < 10 ? `0${index + 1}` : index + 1}</span> <span className="mx-2 opacity-30">/</span> {slides.length}
        </div>
      </header>

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={index}
          custom={direction}
          variants={{
            enter: (d: number) => ({
              y: d > 0 ? 20 : -20,
              opacity: 0,
              scale: 0.98,
              filter: "blur(8px)"
            }),
            center: {
              y: 0,
              opacity: 1,
              scale: 1,
              filter: "blur(0px)"
            },
            exit: (d: number) => ({
              y: d > 0 ? -20 : 20,
              opacity: 0,
              scale: 0.98,
              filter: "blur(8px)"
            })
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            y: { type: "spring", stiffness: 200, damping: 25 },
            opacity: { duration: 0.6 },
            scale: { duration: 0.6 }
          }}
          className="relative z-10 w-full max-w-6xl px-12 md:px-24 flex flex-col justify-center min-h-[60vh] select-none"
        >
          {renderSlide(slide)}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Controls */}
      <footer className="absolute bottom-0 left-0 w-full px-12 pb-12 flex items-center justify-between z-40">
        <div className="flex space-x-2 pointer-events-auto">
          <button 
            onClick={prevSlide}
            disabled={index === 0}
            className={`p-4 rounded-full bg-white/5 border border-white/10 text-white/40 hover:bg-white/10 transition-all ${index === 0 ? 'opacity-20 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={nextSlide}
            disabled={index === slides.length - 1}
            className={`p-4 rounded-full bg-white/10 border border-white/20 text-white hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-900/20 ${index === slides.length - 1 ? 'opacity-20 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="flex items-center space-x-12">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/30 mb-1">Current Section</span>
            <span className="text-sm text-white/80">{slide.tag || "Presentation Content"}</span>
          </div>
          <div className="hidden md:block w-px h-8 bg-white/10"></div>
          <div className="flex space-x-2">
            {slides.map((_, i) => (
              <div 
                key={i} 
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === index ? 'bg-indigo-500 scale-125' : 'bg-white/20'}`}
              />
            ))}
          </div>
        </div>
      </footer>

      {/* Side Decorative Text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center opacity-10 pointer-events-none" style={{ writingMode: "vertical-rl" }}>
        <span className="text-[10px] tracking-[0.5em] text-white uppercase font-bold">CUFE // BEHAVIORAL FINANCE SELECTIVE</span>
      </div>
    </div>
  );
}

function renderSlide(slide: any) {
  switch (slide.layout) {
    case "cover":
      return (
        <div className="flex flex-col space-y-8">
          <motion.div 
            initial={{ y: 20, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            className="flex items-center gap-4 text-white/40 tracking-[0.4em] font-bold text-[10px] uppercase"
          >
            <div className="w-12 h-px bg-indigo-500/30" />
            {slide.header}
          </motion.div>
          <div className="space-y-2">
            <h1 className="text-8xl md:text-9xl font-black tracking-tighter text-white leading-none">
              {slide.title}
            </h1>
            <h1 className="text-8xl md:text-9xl font-black tracking-tighter leading-none text-gradient drop-shadow-[0_0_30px_rgba(129,140,248,0.2)]">
              {slide.subtitle}
            </h1>
          </div>
          <motion.div 
            initial={{ y: 10, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }} 
            transition={{ delay: 0.3 }}
            className="pt-8 text-slate-400 text-2xl font-light tracking-wide flex items-center gap-4"
          >
            <div className="w-1 h-12 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
            {slide.footer}
          </motion.div>
        </div>
      );

    case "list":
      return (
        <div className="space-y-16">
          <div className="space-y-6">
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-bold tracking-widest text-indigo-400 uppercase">
              {slide.tag}
            </span>
            <h2 className="text-7xl font-black tracking-tighter text-white">{slide.title}</h2>
            <p className="text-slate-400 text-2xl font-light leading-relaxed max-w-4xl">{slide.intro}</p>
          </div>
          <div className="grid gap-6">
            {slide.items.map((item: any, i: number) => (
              <motion.div 
                key={i}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 * i }}
                className="flex items-start gap-6 p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-indigo-500/30 hover:bg-white/[0.04] transition-all duration-500 group"
              >
                <div className="mt-1 p-3 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:scale-110 transition-transform">
                  <item.icon size={24} />
                </div>
                <p className="text-xl text-slate-300 leading-relaxed font-medium group-hover:text-white transition-colors">{item.text}</p>
              </motion.div>
            ))}
          </div>
          <p className="border-l-4 border-indigo-500 pl-8 text-slate-500 text-xl italic font-light">
            {slide.outro}
          </p>
        </div>
      );

    case "section":
      return (
        <div className="flex flex-col items-start gap-8">
          <div className="bg-blue-600 px-4 py-1 text-xs font-bold tracking-widest uppercase mb-4">
            {slide.tag}
          </div>
          <h2 className="text-8xl font-bold tracking-tighter leading-none">{slide.title}</h2>
          <div className="w-64 h-2 bg-blue-600" />
          <p className="text-3xl text-white/40 font-light">{slide.subtitle}</p>
        </div>
      );

    case "quote":
      return (
        <div className="max-w-4xl space-y-12">
          <div className="bg-white/5 inline-block px-3 py-1 text-xs font-mono text-white/40 tracking-widest">
            {slide.tag}
          </div>
          <h2 className="text-4xl font-bold text-white/40">{slide.title}</h2>
          <div className="flex gap-8 items-start">
            <div className="w-1.5 h-48 bg-blue-600 shrink-0" />
            <p className="text-5xl font-bold leading-[1.3] text-white">
              {slide.text}
            </p>
          </div>
        </div>
      );

    case "stat":
      return (
        <div className="flex flex-col items-center text-center space-y-8">
          <div className="bg-red-600/20 text-red-500 px-4 py-1 text-xs font-bold tracking-widest uppercase">
            {slide.tag}
          </div>
          <div className="space-y-4">
            <h2 className={`text-[12rem] font-bold leading-none tracking-tighter ${slide.color} drop-shadow-[0_0_80px_rgba(239,68,68,0.3)]`}>
              {slide.value}
            </h2>
            <div className="w-72 h-px bg-white/20 mx-auto" />
            <h3 className="text-4xl font-bold tracking-widest uppercase text-white/80">{slide.label}</h3>
          </div>
          <p className="text-2xl text-white/40 font-light max-w-2xl mx-auto">
            {slide.desc}
          </p>
        </div>
      );

    case "grid-cards":
      return (
        <div className="space-y-16">
          <div className="space-y-4">
            <div className="bg-green-600 px-3 py-1 text-xs font-bold tracking-widest uppercase inline-block">
              {slide.tag}
            </div>
            <h2 className="text-6xl font-bold tracking-tight">{slide.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {slide.cards.map((card: any, i: number) => (
              <motion.div
                key={i}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: i * 0.2 }}
                className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 space-y-6 relative overflow-hidden group"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500" />
                <div className="text-6xl font-bold text-blue-500 group-hover:scale-110 transition-transform duration-500">{card.value}</div>
                <div className="h-px bg-white/10" />
                <div className="space-y-2">
                  <div className="text-2xl font-bold text-white/90">{card.name}</div>
                  <div className="text-white/40 font-light">{card.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      );

    case "big-header":
      return (
        <div className="space-y-8">
          {slide.tag && (
            <div className="text-white/30 text-xs font-mono uppercase tracking-[0.4em] border-b border-white/10 pb-4 inline-block">
              {slide.tag}
            </div>
          )}
          <div className="space-y-2">
            <h2 className="text-6xl font-extralight text-white/40 tracking-tight leading-tight italic">
              {slide.large}
            </h2>
            <h2 className="text-[7rem] font-bold tracking-tighter leading-none text-white md:whitespace-pre-line">
              {slide.accent}
            </h2>
          </div>
          <div className="w-24 h-1.5 bg-blue-600" />
          <p className="text-3xl text-white/50 leading-relaxed max-w-4xl font-light">
            {slide.small}
          </p>
        </div>
      );

    case "table":
      return (
        <div className="space-y-12">
          <div className="space-y-4">
            <div className="text-blue-500 text-xs font-mono tracking-widest uppercase">{slide.tag}</div>
            <h2 className="text-5xl font-bold tracking-tight">{slide.title}</h2>
            <p className="text-white/40 text-xl font-light">{slide.desc}</p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02]">
            <div className="grid grid-cols-[1fr_1.5fr_1.5fr] bg-white/5 border-b border-white/10">
              {slide.headers.map((h: string, i: number) => (
                <div key={i} className="p-5 font-bold text-sm tracking-wide text-white/60 uppercase">{h}</div>
              ))}
            </div>
            {slide.rows.map((row: string[], i: number) => (
              <div key={i} className="grid grid-cols-[1fr_1.5fr_1.5fr] border-b border-white/5 hover:bg-white/[0.03] transition-colors last:border-0 grow">
                {row.map((cell, j) => (
                  <div key={j} className={`p-6 text-sm leading-relaxed ${j === 0 ? 'text-blue-400 font-medium' : 'text-white/80 font-light'}`}>
                    {cell}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      );

    case "list-modern":
      return (
        <div className="space-y-16">
          <div className="space-y-6">
            <div className="text-blue-500 text-xs font-mono tracking-widest uppercase">{slide.tag}</div>
            <h2 className="text-6xl font-bold tracking-tighter">{slide.title}</h2>
            <p className="text-3xl text-white/30 font-light">{slide.intro}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {slide.items.map((item: string, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-6 p-8 rounded-3xl bg-white/[0.03] border border-white/10 group hover:border-blue-500/50 transition-all duration-500"
              >
                <div className="w-3 h-3 rounded-full bg-blue-500 group-hover:scale-150 transition-transform duration-500" />
                <p className="text-2xl font-medium tracking-tight text-white/90 leading-tight">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      );

    case "detail-card":
      return (
        <div className="space-y-12">
          <div className="flex flex-col gap-4">
            <div className="text-white/30 text-xs font-mono uppercase tracking-[0.4em]">{slide.tag}</div>
            <div className="text-blue-500 font-mono text-xl tracking-wider font-light italic">{slide.category}</div>
            <h2 className="text-8xl font-bold tracking-tighter">{slide.title}</h2>
          </div>
          <div className={`p-10 border-l-8 md:p-16 rounded-r-3xl bg-white/[0.02] shadow-2xl space-y-10 ${slide.color}`}>
            <p className="text-4xl font-bold text-white/90 leading-tight">
              {slide.main}
            </p>
            <div className="space-y-6 pt-6 border-t border-white/10">
              <div className="flex items-center gap-4 text-2xl font-light text-white/60 italic">
                <Layout size={24} className="text-blue-500/50" />
                {slide.rep}
              </div>
              <div className="flex items-center gap-4 text-2xl font-light text-white/60 italic">
                <TrendingUp size={24} className="text-blue-500/50" />
                {slide.feature}
              </div>
            </div>
          </div>
        </div>
      );

    case "dual-pathology":
      return (
        <div className="space-y-12">
          <div className="space-y-4">
            <div className="bg-red-600 px-3 py-1 text-xs font-bold tracking-widest uppercase inline-block">{slide.tag}</div>
            <h2 className="text-6xl font-bold tracking-tighter">{slide.title}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 rounded-3xl overflow-hidden border border-white/10">
            <div className="bg-black p-12 space-y-6 hover:bg-white/[0.02] transition-colors">
              <div className="text-red-500 font-bold text-lg tracking-widest uppercase">{slide.left.label}</div>
              <p className="text-4xl font-bold leading-snug tracking-tight text-white/90">
                {slide.left.text}
              </p>
            </div>
            <div className="bg-black p-12 space-y-6 border-l border-white/10 hover:bg-white/[0.02] transition-colors">
              <div className="text-blue-500 font-bold text-lg tracking-widest uppercase">{slide.right.label}</div>
              <p className="text-3xl font-light leading-relaxed text-white/60 italic">
                {slide.right.text}
              </p>
            </div>
          </div>
        </div>
      );

    case "vs-comparison":
      return (
        <div className="space-y-12">
          <div className="bg-purple-600 px-3 py-1 text-xs font-bold tracking-widest uppercase inline-block">{slide.tag}</div>
          <div className="flex flex-col md:flex-row items-center gap-12 text-center md:text-left h-[50vh]">
            <div className="flex-1 space-y-10 border-l-4 border-red-500 pl-10 h-full flex flex-col justify-center bg-linear-to-r from-red-500/5 to-transparent">
              <h3 className="text-7xl font-bold text-red-500/90 tracking-tighter">{slide.left.title}</h3>
              <ul className="space-y-4 text-2xl text-white/40 font-light">
                {slide.left.items.map((it: string, i: number) => <li key={i}>{it}</li>)}
              </ul>
            </div>
            <div className="text-5xl font-mono text-white/20 italic font-thin shrink-0 md:rotate-0 rotate-90">VS</div>
            <div className="flex-1 space-y-10 border-l-4 border-blue-500 pl-10 h-full flex flex-col justify-center bg-linear-to-r from-blue-500/5 to-transparent">
              <h3 className="text-7xl font-bold text-blue-500/90 tracking-tighter">{slide.right.title}</h3>
              <ul className="space-y-4 text-2xl text-white/40 font-light">
                {slide.right.items.map((it: string, i: number) => <li key={i}>{it}</li>)}
              </ul>
            </div>
          </div>
        </div>
      );

    case "academic":
      return (
        <div className="flex flex-col justify-center gap-12">
          <div className="space-y-4">
            <div className="bg-blue-600/20 text-blue-400 px-3 py-1 text-xs font-bold tracking-[0.3em] uppercase inline-block">
              {slide.tag}
            </div>
            <div className="text-white/30 font-mono text-xl">{slide.author}</div>
          </div>
          <div className="space-y-8">
            <h2 className="text-7xl font-bold tracking-tighter leading-tight bg-linear-to-r from-white to-white/40 bg-clip-text text-transparent">
              {slide.title}
            </h2>
            <div className="w-48 h-1 bg-white/10" />
            <p className="text-4xl text-white/70 font-light leading-relaxed italic max-w-4xl">
              {slide.main}
            </p>
          </div>
          <div className="mt-12 text-blue-500/50 text-xl font-light italic border-t border-white/5 pt-8">
            {slide.footer}
          </div>
        </div>
      );

    case "break":
      return (
        <div className="flex flex-col items-center justify-center text-center space-y-12">
          <div className="relative group">
             <div className="absolute inset-0 bg-white blur-3xl opacity-5 group-hover:opacity-10 transition-opacity" />
             <div className="relative p-16 rounded-full border border-white/10 bg-white/[0.02]">
                <Moon size={120} className="text-white/20 animate-pulse" />
             </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-8xl font-bold tracking-tighter">{slide.title}</h2>
            <div className="w-16 h-px bg-white/20 mx-auto" />
            <p className="text-3xl text-white/30 font-light uppercase tracking-[0.5em]">{slide.subtitle}</p>
          </div>
        </div>
      );

    default:
      return <div>Slide Layout Not Found</div>;
  }
}
