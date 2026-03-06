import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Menu, 
  Globe, 
  User,
  ArrowRight,
  ChevronRight,
  LogOut,
  Building2,
  Award,
  Zap,
  Shield,
  Users
} from 'lucide-react';
import AIMentor from './components/AIMentor';
import LoginModal from './components/LoginModal';
import MembershipModal from './components/MembershipModal';
import { translations, Language } from './i18n';
import { User as UserType } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isMembershipModalOpen, setIsMembershipModalOpen] = useState(false);
  const [user, setUser] = useState<UserType | null>(null);
  const t = translations[lang];

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'zh' : 'en');
  };

  const handleLogin = (userData: UserType) => {
    setUser(userData);
    localStorage.setItem('arete_user', JSON.stringify(userData));
  };

  const handleUpdateUser = (userData: UserType) => {
    setUser(userData);
    localStorage.setItem('arete_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('arete_user');
  };

  const handleJoinMembership = () => {
    if (!user) {
      setIsLoginModalOpen(true);
    } else {
      setIsMembershipModalOpen(true);
    }
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('arete_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 border-b border-white/5 bg-[#0A0A0B]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="/" className="text-xl font-bold tracking-tighter text-white">
              ARETE<span className="text-blue-500">SFA</span>
            </a>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
              <a href="#insights" className="hover:text-white transition-colors">{t.nav.insights}</a>
              <a href="#academy" className="hover:text-white transition-colors">{t.nav.academy}</a>
              <a href="#events" className="hover:text-white transition-colors">{t.nav.events}</a>
              <button onClick={handleJoinMembership} className="hover:text-white transition-colors">{t.nav.membership}</button>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleLang}
              className="p-2 text-slate-400 hover:text-white transition-colors flex items-center gap-2 text-xs font-bold"
            >
              <Globe size={18} />
              {lang.toUpperCase()}
            </button>
            
            {user ? (
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-[10px] text-slate-400 font-mono">{user.email}</span>
                  <span className="text-[9px] uppercase tracking-wider text-blue-400 font-bold">{user.membership_type}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                  title={t.auth.logoutButton}
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors"
              >
                <User size={16} />
                {t.nav.login}
              </button>
            )}
            
            <button className="md:hidden p-2 text-slate-400">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 px-6 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-blue-500/10 blur-[120px] -z-10 rounded-full" />
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-wider uppercase mb-6">
                {t.hero.badge}
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-8 leading-[0.9]">
                {t.hero.title.split('Search Fund').map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Search Fund</span>}
                  </React.Fragment>
                ))}
              </h1>
              <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-12 leading-relaxed">
                {t.hero.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-500 transition-all flex items-center justify-center gap-2 group">
                  {t.hero.ctaPrimary}
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={handleJoinMembership}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold hover:bg-white/10 transition-all"
                >
                  {t.hero.ctaSecondary}
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="py-12 border-y border-white/5 bg-white/[0.01]">
          <div className="max-w-7xl mx-auto px-6">
            <p className="text-center text-[10px] uppercase tracking-[0.3em] text-slate-600 font-bold mb-10">
              {lang === 'en' ? 'Trusted by leading institutions' : '深受领先机构信赖'}
            </p>
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
              <div className="flex items-center gap-2 font-bold text-xl tracking-tighter"><Building2 size={24} className="text-blue-500" /> BOARDX</div>
              <div className="flex items-center gap-2 font-bold text-xl tracking-tighter"><Award size={24} className="text-indigo-500" /> SCENIUS</div>
              <div className="flex items-center gap-2 font-bold text-xl tracking-tighter"><Shield size={24} className="text-emerald-500" /> RAIN</div>
              <div className="flex items-center gap-2 font-bold text-xl tracking-tighter"><Users size={24} className="text-amber-500" /> EIR HUB</div>
            </div>
          </div>
        </section>

        {/* Ecosystem Roles */}
        <section className="py-24 px-6 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { key: 'entrepreneurs', icon: '🚀' },
                { key: 'enterprises', icon: '🏢' },
                { key: 'capital', icon: '⚖️' },
                { key: 'mentors', icon: '🎓' },
              ].map((role, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-8 hover:border-blue-500/40 transition-colors group cursor-pointer"
                >
                  <div className="text-4xl mb-6">{role.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3 flex items-center justify-between">
                    {(t.roles as any)[role.key].title}
                    <ChevronRight size={18} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {(t.roles as any)[role.key].desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Methodology Keywords */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {['BoardX', 'Matching Engine', 'AI Agents', '3DS', 'EDP', 'ISA', 'OPC', 'Scenius', 'RAIN'].map((kw, i) => (
                <span key={i} className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 text-sm font-mono hover:text-blue-400 hover:border-blue-500/40 transition-all cursor-default">
                  #{kw}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Insights Section */}
        <section id="insights" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">{t.insights.title}</h2>
                <p className="text-slate-400">{t.insights.subtitle}</p>
              </div>
              <button className="text-blue-400 font-medium hover:text-blue-300 transition-colors flex items-center gap-1">
                {t.insights.viewAll} <ChevronRight size={16} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: lang === 'en' ? 'The Rise of AI Agents in M&A' : 'AI 智能体在并购中的崛起', cat: lang === 'en' ? 'Technology' : '技术', date: 'Mar 05, 2026' },
                { title: lang === 'en' ? 'Search Fund Economics 101' : '搜索基金经济学入门', cat: lang === 'en' ? 'Finance' : '金融', date: 'Mar 02, 2026' },
                { title: lang === 'en' ? 'Building a Scenius for Innovation' : '构建创新集体智慧', cat: lang === 'en' ? 'Ecosystem' : '生态', date: 'Feb 28, 2026' },
              ].map((post, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="aspect-video rounded-2xl bg-white/5 mb-6 overflow-hidden border border-white/10">
                    <img 
                      src={`https://picsum.photos/seed/${post.title}/800/450`} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-3 block">{post.cat}</span>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 text-sm">{post.date}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Academy Section */}
        <section id="academy" className="py-24 px-6 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">{t.academy.title}</h2>
                <p className="text-slate-400">{t.academy.subtitle}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: '3DS: 3-Day Search', desc: lang === 'en' ? 'Intensive bootcamp for aspiring EIRs to validate their search thesis.' : '为有志于 EIR 的人提供的强化训练营，旨在验证其搜索课题。', type: lang === 'en' ? 'Workshop' : '工作坊' },
                { title: 'EDP: Executive Development', desc: lang === 'en' ? 'Advanced leadership training for post-acquisition management.' : '针对收购后管理的高级领导力培训。', type: lang === 'en' ? 'Cohort' : '训练营' },
              ].map((course, i) => (
                <div key={i} className="glass-card p-8 flex flex-col md:flex-row gap-8 hover:border-blue-500/40 transition-all group">
                  <div className="w-full md:w-48 h-48 rounded-xl bg-white/5 overflow-hidden border border-white/10 shrink-0">
                    <img src={`https://picsum.photos/seed/${course.title}/400/400`} alt={course.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2 block">{course.type}</span>
                      <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">{course.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-6">{course.desc}</p>
                    </div>
                    <button className="w-fit text-sm font-semibold text-white flex items-center gap-2 group/btn">
                      {t.academy.learnMore} <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Events Section */}
        <section id="events" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">{t.events.title}</h2>
                <p className="text-slate-400">{t.events.subtitle}</p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { title: lang === 'en' ? 'Global Search Fund Summit 2026' : '2026 全球搜索基金峰会', date: 'May 12-14', loc: lang === 'en' ? 'London / Hybrid' : '伦敦 / 混合', type: lang === 'en' ? 'Summit' : '峰会' },
                { title: lang === 'en' ? 'AI Matching Engine Demo Day' : 'AI 匹配引擎演示日', date: 'Jun 05', loc: lang === 'en' ? 'Online' : '在线', type: lang === 'en' ? 'Demo Day' : '演示日' },
                { title: lang === 'en' ? 'EIR Networking Mixer' : 'EIR 社交酒会', date: 'Jun 18', loc: lang === 'en' ? 'Singapore' : '新加坡', type: lang === 'en' ? 'Networking' : '社交' },
              ].map((event, i) => (
                <div key={i} className="glass-card p-6 flex flex-col sm:flex-row items-center justify-between gap-6 hover:bg-white/[0.08] transition-all cursor-pointer">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-xl bg-blue-500/10 border border-blue-500/20 flex flex-col items-center justify-center text-blue-400">
                      <span className="text-xs font-bold uppercase">{event.date.split(' ')[0]}</span>
                      <span className="text-lg font-bold">{event.date.split(' ')[1]}</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1">{event.title}</h3>
                      <p className="text-slate-400 text-sm">{event.loc} • {event.type}</p>
                    </div>
                  </div>
                  <button className="px-6 py-2 rounded-full border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors">
                    {t.events.register}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Membership Section */}
        <section id="membership" className="py-24 px-6 bg-blue-600/5">
          <div className="max-w-7xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6 tracking-tight">{t.membership.title}</h2>
            <p className="max-w-2xl mx-auto text-slate-400">{t.membership.subtitle}</p>
          </div>
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: lang === 'en' ? 'Community' : '社区', price: lang === 'en' ? 'Free' : '免费', features: lang === 'en' ? ['Public Insights', 'Event Notifications', 'Basic AI Mentor'] : ['公开洞察', '活动通知', '基础 AI 导师'] },
              { name: lang === 'en' ? 'Professional' : '专业', price: '$99/mo', features: lang === 'en' ? ['Premium Insights', '15% Event Discount', 'Advanced AI Mentor', 'Academy Access'] : ['优质洞察', '15% 活动折扣', '高级 AI 导师', '学院访问权'], featured: true },
              { name: lang === 'en' ? 'Partner' : '伙伴', price: lang === 'en' ? 'Custom' : '定制', features: lang === 'en' ? ['Matching Engine Access', 'BoardX Integration', 'Priority EIR Support', 'Custom Reports'] : ['匹配引擎访问权', 'BoardX 集成', '优先 EIR 支持', '定制报告'] },
            ].map((plan, i) => (
              <div key={i} className={`glass-card p-8 flex flex-col ${plan.featured ? 'border-blue-500/50 ring-1 ring-blue-500/20 scale-105 bg-blue-500/5' : ''}`}>
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="text-3xl font-bold text-white mb-8">{plan.price}</div>
                <ul className="flex-1 space-y-4 mb-8">
                  {plan.features.map((f, j) => (
                    <li key={j} className="text-sm text-slate-400 flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-blue-500" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={handleJoinMembership}
                  className={`w-full py-3 rounded-xl font-semibold transition-all ${
                    plan.featured ? 'bg-blue-600 text-white hover:bg-blue-500' : 'bg-white/5 text-white border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {plan.price === 'Custom' || plan.price === '定制' ? t.membership.contactUs : t.membership.getStarted}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section className="py-24 px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-8 tracking-tight">{t.about.title}</h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              {t.about.desc}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-2xl font-bold text-white mb-1">50+</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">EIRs</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">$200M+</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">AUM</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">12</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">{lang === 'en' ? 'Countries' : '国家'}</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white mb-1">AI-First</div>
                <div className="text-xs text-slate-500 uppercase tracking-widest">{lang === 'en' ? 'Approach' : '方法'}</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <a href="/" className="text-2xl font-bold tracking-tighter text-white mb-6 block">
              ARETE<span className="text-blue-500">SFA</span>
            </a>
            <p className="max-w-xs text-slate-400 text-sm leading-relaxed mb-8">
              {lang === 'en' 
                ? 'The premier ecosystem for Search Funds and innovation-driven entrepreneurship. Bridging capital, talent, and technology.'
                : '搜索基金和创新驱动型创业的首选生态系统。连接资本、人才和技术。'}
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">{lang === 'en' ? 'Platform' : '平台'}</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">{t.nav.insights}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t.nav.academy}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t.nav.events}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t.nav.membership}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">{lang === 'en' ? 'Connect' : '联系'}</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{lang === 'en' ? 'Contact' : '联系我们'}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{lang === 'en' ? 'Privacy Policy' : '隐私政策'}</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs">© 2026 AreteSFA Future Laboratory. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-slate-500 text-xs flex items-center gap-1">
              <Globe size={12} /> EN / ZH
            </span>
          </div>
        </div>
      </footer>

      {/* AI Mentor Widget */}
      <AIMentor lang={lang} />

      {/* Login Modal */}
      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        onLogin={handleLogin}
        lang={lang}
      />

      {/* Membership Modal */}
      <MembershipModal
        isOpen={isMembershipModalOpen}
        onClose={() => setIsMembershipModalOpen(false)}
        user={user}
        onUpdateUser={handleUpdateUser}
        lang={lang}
      />
    </div>
  );
}
