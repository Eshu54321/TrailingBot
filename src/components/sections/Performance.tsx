"use client";

import { useState, useEffect, useRef } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { enhancerStats, enhancerChartData, cautiousStats, cautiousChartData } from '@/data/performanceData';
import { TrendingUp, BarChart3, Activity, ShieldCheck, CheckCircle2 } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

type PlanType = 'enhancer' | 'cautious';

export default function Performance() {
    const [activePlan, setActivePlan] = useState<PlanType>('enhancer');
    const containerRef = useRef<HTMLDivElement>(null);

    // Data selector based on active plan
    const stats = activePlan === 'enhancer' ? enhancerStats : cautiousStats;
    const chartData = activePlan === 'enhancer' ? enhancerChartData : cautiousChartData;
    const color = activePlan === 'enhancer' ? "#2563eb" : "#059669"; // Blue vs Emerald
    const gradientId = activePlan === 'enhancer' ? "colorBlue" : "colorEmerald";

    // Re-trigger animations when plan changes
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(".stat-card",
                { y: 20, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.4,
                    stagger: 0.1,
                    ease: "power2.out"
                }
            );
        }, containerRef);
        return () => ctx.revert();
    }, [activePlan]);

    // Initial Scroll Trigger
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(containerRef.current, {
                y: 50,
                opacity: 0,
                duration: 0.8,
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: "top 80%",
                }
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section id="performance" ref={containerRef} className="py-24 bg-white relative">
            <div className="container">
                <div className="text-center mb-12">
                    <span className="text-blue-600 font-semibold tracking-wide uppercase text-sm">Real-Time Results</span>
                    <h2 className="text-3xl md:text-5xl font-bold mt-2 mb-4 text-gray-900">Live Trading <span className="text-blue-600">Performance</span></h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Transparent, verified trading history directly from our MetaTrader 5 master accounts.
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex justify-center mb-12">
                    <div className="bg-gray-100 p-1.5 rounded-full inline-flex">
                        <button
                            onClick={() => setActivePlan('enhancer')}
                            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${activePlan === 'enhancer'
                                ? 'bg-white text-blue-600 shadow-sm'
                                : 'text-gray-500 hover:text-gray-900'
                                }`}
                        >
                            Trailing Enhancer
                        </button>
                        <button
                            onClick={() => setActivePlan('cautious')}
                            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${activePlan === 'cautious'
                                ? 'bg-white text-emerald-600 shadow-sm'
                                : 'text-gray-500 hover:text-gray-900'
                                }`}
                        >
                            Trailing Cautious
                        </button>
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8 items-start">

                    {/* Chart Area (2/3 width) */}
                    <div className="lg:col-span-2 bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-lg shadow-gray-100/50">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">Equity Curve</h3>
                                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                    Verified Result
                                </div>
                            </div>
                            <div className="text-right">
                                <span className={`text-2xl font-bold ${activePlan === 'enhancer' ? 'text-blue-600' : 'text-emerald-600'}`}>
                                    {stats.totalGain}
                                </span>
                                <p className="text-xs text-gray-500 uppercase tracking-wide">Total Gain</p>
                            </div>
                        </div>

                        <div className="h-[350px] w-full min-w-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorEmerald" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#059669" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#059669" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                                    <XAxis
                                        dataKey="date"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#9ca3af', fontSize: 12 }}
                                        dy={10}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: '#9ca3af', fontSize: 12 }}
                                        tickFormatter={(value) => `$${value / 1000}k`}
                                    />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
                                        formatter={(value: any) => [`$${value.toLocaleString()}`, 'Equity']}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="equity"
                                        stroke={color}
                                        strokeWidth={3}
                                        fillOpacity={1}
                                        fill={`url(#${gradientId})`}
                                        animationDuration={1500}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Stats Grid (1/3 width) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">

                        <div className="stat-card bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:border-blue-100 transition-colors">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <Activity className="h-5 w-5 text-blue-500" />
                                </div>
                                <span className="text-sm font-medium text-gray-500">Monthly Average</span>
                            </div>
                            <p className="text-3xl font-bold text-gray-900">{stats.monthlyAvg}</p>
                        </div>

                        <div className="stat-card bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:border-blue-100 transition-colors">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                </div>
                                <span className="text-sm font-medium text-gray-500">Win Rate</span>
                            </div>
                            <p className="text-3xl font-bold text-gray-900">{stats.winRate}</p>
                        </div>

                        <div className="stat-card bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:border-blue-100 transition-colors">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <ShieldCheck className="h-5 w-5 text-red-500" />
                                </div>
                                <span className="text-sm font-medium text-gray-500">Max Drawdown</span>
                            </div>
                            <p className="text-3xl font-bold text-gray-900">{stats.drawdown}</p>
                        </div>

                        <div className="stat-card bg-gray-50 p-6 rounded-2xl border border-gray-100 hover:border-blue-100 transition-colors">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <BarChart3 className="h-5 w-5 text-purple-500" />
                                </div>
                                <span className="text-sm font-medium text-gray-500">Profit Factor</span>
                            </div>
                            <p className="text-3xl font-bold text-gray-900">{stats.profitFactor}</p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
