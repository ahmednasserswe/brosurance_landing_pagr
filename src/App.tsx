/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  HeartCrack, 
  Coins, 
  UserCheck, 
  Clock, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  AlertCircle,
  Menu,
  X,
  ArrowRight,
  Beer,
  Coffee,
  Utensils,
  Ghost
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <span className="font-display font-bold text-2xl tracking-tight">BROSURANCE</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
          <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">The Bro-cess</a>
          <a href="#plans" className="hover:text-indigo-600 transition-colors">Policies</a>
          <a href="#testimonials" className="hover:text-indigo-600 transition-colors">Success Stories</a>
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
            Get Covered
          </button>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#how-it-works" onClick={() => setIsOpen(false)}>The Bro-cess</a>
            <a href="#plans" onClick={() => setIsOpen(false)}>Policies</a>
            <a href="#testimonials" onClick={() => setIsOpen(false)}>Success Stories</a>
            <button className="bg-indigo-600 text-white px-6 py-3 rounded-xl">Get Covered</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6 hero-gradient overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            <Star className="w-4 h-4 fill-indigo-700" />
            <span>Voted #1 Wingman App 2026</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6">
            Because a <span className="text-indigo-600 italic">Bad Date</span> Shouldn't Cost a Fortune.
          </h1>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed">
            The world's first insurance policy for the modern gentleman. We reimburse your dinner, drinks, and dignity when a promising evening ends in an unexpected ghosting.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 group shadow-xl shadow-indigo-200">
              Start My Policy
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:border-indigo-600 transition-all">
              How it Works
            </button>
          </div>
          <div className="mt-8 flex items-center gap-4 text-slate-500 text-sm">
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/bro${i}/100/100`} 
                  className="w-8 h-8 rounded-full border-2 border-white"
                  referrerPolicy="no-referrer"
                  alt="User"
                />
              ))}
            </div>
            <span>Joined by 50,000+ Bros worldwide</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-100">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mb-1">Policy Holder</p>
                <h3 className="text-2xl font-bold">Chad Broington</h3>
              </div>
              <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold">ACTIVE</div>
            </div>
            
            <div className="space-y-6">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-slate-500">Last Claim Status</span>
                  <span className="text-sm font-bold text-indigo-600">Approved</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-white p-2 rounded-lg shadow-sm">
                    <Utensils className="w-5 h-5 text-slate-600" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Fancy Steakhouse Date</p>
                    <p className="text-xs text-slate-400">Reason: "She ordered the Lobster then left early"</p>
                  </div>
                  <div className="ml-auto font-bold text-emerald-600">+$245.00</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-indigo-600 rounded-2xl text-white">
                  <p className="text-[10px] uppercase font-bold opacity-70 mb-1">Total Recovered</p>
                  <p className="text-2xl font-bold">$842.50</p>
                </div>
                <div className="p-4 bg-slate-900 rounded-2xl text-white">
                  <p className="text-[10px] uppercase font-bold opacity-70 mb-1">Wingman Level</p>
                  <p className="text-2xl font-bold">Platinum</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-indigo-400/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-600/10 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const steps = [
    {
      icon: <Beer className="w-8 h-8" />,
      title: "Pay for the Date",
      desc: "Be the gentleman you are. Cover the bill, the drinks, and the Uber home."
    },
    {
      icon: <Ghost className="w-8 h-8" />,
      title: "Get Ghosted",
      desc: "If she doesn't text back within 48 hours or says 'I think of you as a brother'."
    },
    {
      icon: <Coins className="w-8 h-8" />,
      title: "File a Claim",
      desc: "Upload a screenshot of the receipt and the 'Read' receipt. Our AI verifies the rejection."
    },
    {
      icon: <UserCheck className="w-8 h-8" />,
      title: "Get Paid",
      desc: "Funds are deposited into your Bro-Wallet within minutes. Ready for the next one."
    }
  ];

  return (
    <section id="how-it-works" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">The Bro-cess</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Our claims process is faster than she can say "I'm not looking for anything serious right now."
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100 relative group"
            >
              <div className="bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm mb-6 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{step.desc}</p>
              <div className="absolute top-8 right-8 text-4xl font-black text-slate-200 opacity-50">0{idx + 1}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Pricing = () => {
  const plans = [
    {
      name: "The Wingman",
      price: "19",
      features: ["Up to $100 coverage/date", "3 claims per month", "Coffee & Drinks only", "Standard rejection AI"],
      recommended: false
    },
    {
      name: "The Casanova",
      price: "49",
      features: ["Up to $300 coverage/date", "Unlimited claims", "Dinner & Movies included", "Priority rejection AI", "Ghosting protection"],
      recommended: true
    },
    {
      name: "The Legend",
      price: "99",
      features: ["Unlimited coverage", "Concierge claim support", "Weekend getaway protection", "Brosurance Black Card", "Free therapy session"],
      recommended: false
    }
  ];

  return (
    <section id="plans" className="py-24 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Choose Your Shield</h2>
          <p className="text-slate-600 text-lg">Flexible policies for every type of romantic risk.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div 
              key={idx}
              className={`p-10 rounded-[2.5rem] relative ${plan.recommended ? 'bg-slate-900 text-white shadow-2xl scale-105 z-10' : 'bg-white border border-slate-200'}`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-xs font-bold">
                  MOST POPULAR
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black">${plan.price}</span>
                <span className="text-slate-400 text-sm">/month</span>
              </div>
              <ul className="space-y-4 mb-10">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className={`w-5 h-5 ${plan.recommended ? 'text-indigo-400' : 'text-indigo-600'}`} />
                    <span className={plan.recommended ? 'text-slate-300' : 'text-slate-600'}>{f}</span>
                  </li>
                ))}
              </ul>
              <button className={`w-full py-4 rounded-2xl font-bold transition-all ${plan.recommended ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-slate-100 hover:bg-slate-200 text-slate-900'}`}>
                Select Policy
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    {
      name: "Brad S.",
      role: "Serial Dater",
      content: "I took a girl to a Michelin star restaurant. She ordered the tasting menu, two bottles of wine, and then told me she was 'actually getting back with her ex' during dessert. Brosurance paid me back before the Uber arrived. Life saver.",
      rating: 5
    },
    {
      name: "Justin T.",
      role: "Nice Guy",
      content: "I've always believed in covering the bill, but it hurts when you're ghosted after a great evening. Brosurance takes the sting out of the investment. Now I can focus on the conversation, not the check.",
      rating: 5
    },
    {
      name: "Kyle R.",
      role: "Certified Bro",
      content: "The rejection AI is incredible. It analyzed her 'I'm busy for the next 3 months' text and immediately classified it as a soft-ghost. Money was in my account in 5 minutes.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-center mb-16">Bros Who Bounced Back</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-3xl bg-slate-50 border border-slate-100"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-slate-600 italic mb-6">"{review.content}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-200" />
                <div>
                  <p className="font-bold text-sm">{review.name}</p>
                  <p className="text-xs text-slate-400">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <ShieldCheck className="text-indigo-500 w-8 h-8" />
            <span className="font-display font-bold text-2xl tracking-tight">BROSURANCE</span>
          </div>
          <p className="text-slate-400 max-w-sm mb-8">
            Protecting the wallets and hearts of gentlemen since 2026. Because chivalry isn't dead, it's just expensive.
          </p>
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer">
              <span className="font-bold">X</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-indigo-600 transition-colors cursor-pointer">
              <span className="font-bold">IG</span>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">The Manifesto</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers (Wingmen Wanted)</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Legal</h4>
          <ul className="space-y-4 text-slate-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Bro-service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Rejection Guidelines</a></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
        © 2026 Brosurance Inc. All rights reserved. Brosurance is a parody product. We do not actually pay for your bad dates. Please date responsibly.
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Features />
      <div className="bg-indigo-600 py-12 overflow-hidden whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 items-center text-white/30 font-display font-black text-6xl uppercase"
        >
          <span>Get Reimbursed</span>
          <span>•</span>
          <span>No More Ghosting Losses</span>
          <span>•</span>
          <span>Protect Your Wallet</span>
          <span>•</span>
          <span>The Ultimate Wingman</span>
          <span>•</span>
          <span>Get Reimbursed</span>
          <span>•</span>
          <span>No More Ghosting Losses</span>
        </motion.div>
      </div>
      <Pricing />
      <Testimonials />
      
      <section className="py-24 px-6 bg-indigo-600 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-8">
            Stop Paying for Rejection. Start Getting Covered.
          </h2>
          <p className="text-indigo-100 text-xl mb-12">
            Join 50,000+ bros who have already recovered over $2.5M in dating expenses.
          </p>
          <button className="bg-white text-indigo-600 px-10 py-5 rounded-2xl font-black text-xl hover:bg-slate-100 transition-all shadow-2xl">
            GET BROSURANCE NOW
          </button>
        </div>
        {/* Background blobs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-400/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
      </section>

      <Footer />
    </div>
  );
}
