
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, ArrowUpRight } from 'lucide-react';

const data = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
  { name: 'Jul', value: 7000 },
];

const MarketAnalysis: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full mb-6 font-semibold text-sm">
              <TrendingUp className="w-4 h-4" />
              Market Intelligence
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
              AI-Driven Market <br />
              Trends & Predictions
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Our neural networks analyze thousands of local data points—from school ratings to upcoming infrastructure projects—to give you a competitive edge in pricing and investment potential.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-bold text-slate-900 mb-1">+12.4%</div>
                <div className="text-slate-500 text-sm">Avg. Property Appreciation</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900 mb-1">98%</div>
                <div className="text-slate-500 text-sm">AI Prediction Accuracy</div>
              </div>
            </div>

            <button className="mt-10 flex items-center gap-2 font-bold text-indigo-600 hover:text-indigo-700 transition-colors group">
              Explore Full Market Report
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

          <div className="bg-slate-50 rounded-[40px] p-8 border border-slate-100 shadow-sm relative">
            <div className="absolute -top-4 -right-4 bg-indigo-600 text-white p-6 rounded-3xl shadow-xl z-10 hidden sm:block">
              <div className="text-sm opacity-80 mb-1">Portfolio Growth</div>
              <div className="text-2xl font-bold">$1.2M+</div>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
                  />
                  <Area type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketAnalysis;
