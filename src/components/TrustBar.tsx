/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from 'react';
import { MapPin, Users, Smartphone, Zap, ShieldCheck } from 'lucide-react';

interface StatCounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

function StatCounter({ end, suffix = '', duration = 1500 }: StatCounterProps) {
  const [count, setCount] = useState(0);
  const countRef = useRef(count);
  const elementRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrameId: number;

    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      const nextCount = Math.floor(progress * end);
      if (nextCount !== countRef.current) {
        setCount(nextCount);
        countRef.current = nextCount;
      }

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCount);
      } else {
        setCount(end); // safeguard exact value
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animationFrameId = requestAnimationFrame(updateCount);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, [end, duration]);

  return (
    <span ref={elementRef} className="font-mono text-3xl sm:text-4xl font-extrabold text-slate-900">
      {count.toLocaleString('en-IN')}{suffix}
    </span>
  );
}

export default function TrustBar() {
  const stats = [
    {
      id: 'stat-locations',
      icon: <MapPin className="h-5 w-5 text-blue-600" />,
      label: 'Luxury Showrooms',
      sub: 'Lashkar & Phool Bagh',
      end: 2,
      suffix: '',
    },
    {
      id: 'stat-customers',
      icon: <Users className="h-5 w-5 text-emerald-600" />,
      label: 'Happy Gwalior Customers',
      sub: 'Verified transactions',
      end: 12000,
      suffix: '+',
    },
    {
      id: 'stat-brands',
      icon: <Smartphone className="h-5 w-5 text-indigo-600" />,
      label: 'Premium Brands',
      sub: 'Direct support networks',
      end: 10,
      suffix: '+',
    },
    {
      id: 'stat-repairs',
      icon: <Zap className="h-5 w-5 text-amber-600" />,
      label: 'Average Repair Speed',
      sub: 'In-house diagnostic labs',
      end: 45,
      suffix: ' Mins',
    },
    {
      id: 'stat-qa',
      icon: <ShieldCheck className="h-5 w-5 text-blue-500" />,
      label: 'Quality Point Audits',
      sub: 'On every certified device',
      end: 45,
      suffix: '-Points',
    },
  ];

  return (
    <section className="relative z-20 bg-[#F1F5F9] py-8 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        
        {/* Statistics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {stats.map((stat) => (
            <div 
              key={stat.id}
              className="group relative flex flex-col justify-between p-5 rounded-3xl bg-white border border-slate-200/60 shadow-sm hover:border-slate-350 transition-all duration-350"
            >
              {/* Blur Hover Effect */}
              <div className="absolute inset-0 rounded-3xl bg-blue-500/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-50 border border-slate-100 group-hover:border-slate-200 transition-colors">
                  {stat.icon}
                </div>
                <span className="text-[9px] font-mono tracking-wider uppercase text-slate-400 block font-bold">Audited Stat</span>
              </div>

              <div>
                <StatCounter end={stat.end} suffix={stat.suffix} />
                <span className="text-slate-900 text-xs font-bold block mt-2 font-display">{stat.label}</span>
                <span className="text-slate-500 text-[10px] block mt-0.5 leading-tight">{stat.sub}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
