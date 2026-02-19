import React, { type ReactElement } from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
    label: string;
    val: string | number;
    sub: string;
    icon: ReactElement;
    color: string;
    text: string;
    delay: number;
}

const StatCard: React.FC<StatCardProps> = ({
    label,
    val,
    sub,
    icon,
    color,
    text,
    delay
}) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay }}
            className="relative overflow-hidden group p-6 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300"
        >
            <div className="relative z-10 flex justify-between items-start">
                <div>
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-1">
                        {label}
                    </p>
                    <h3 className="text-4xl font-black text-slate-900 tracking-tighter">
                        {val}
                    </h3>
                    <p className="text-xs font-bold text-slate-500 mt-2 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-slate-400"></span>
                        {sub}
                    </p>
                </div>

                <div className={`${color} ${text} p-3 rounded-2xl shadow-lg flex items-center justify-center`}>
                    {React.cloneElement(icon as ReactElement<{ size?: number }>, { size: 22 })}
                </div>
            </div>
        </motion.div>
    );
};

export default StatCard;