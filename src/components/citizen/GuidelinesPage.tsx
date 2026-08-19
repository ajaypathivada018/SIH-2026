import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  XCircle,
  Leaf,
  FileText,
  Sparkles,
  Info,
  ShieldAlert
} from 'lucide-react';


export const GuidelinesPage: React.FC = () => {
  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Swachh Municipal Guidelines</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Waste Segregation Manual
          </h1>
          <p className="text-emerald-100/90 text-sm mt-1 max-w-2xl">
            Official municipal guide for source segregation. Proper waste segregation ensures maximum recycling and keeps our city clean and green.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/20 flex items-center space-x-2 text-xs">
          <Sparkles className="w-5 h-5 text-amber-300" />
          <span className="font-bold text-white">Rule 1: Segregate Before 8 AM</span>
        </div>
      </div>

      {/* 3 Main Bin Category Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Category 1: Green Bin (Wet Waste) */}
        <div className="bg-white rounded-3xl border-2 border-emerald-500 shadow-md overflow-hidden flex flex-col justify-between">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-5 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center font-extrabold text-sm">
                01
              </span>
              <span className="text-[10px] bg-white/20 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Green Bin
              </span>
            </div>
            <h2 className="text-xl font-black tracking-tight flex items-center space-x-2">
              <Leaf className="w-6 h-6 text-emerald-200" />
              <span>Wet Waste</span>
            </h2>
            <p className="text-xs text-emerald-100 mt-1 font-medium">
              Biodegradable Organic Kitchen Waste
            </p>
          </div>

          <div className="p-6 space-y-4 text-xs flex-1">
            <div>
              <h4 className="font-bold text-slate-900 mb-2 uppercase tracking-wider text-[11px]">
                What Goes in Green Bin:
              </h4>
              <ul className="space-y-2">
                {[
                  'Food waste, cooked leftovers, and rice',
                  'Vegetable and fruit peels & seeds',
                  'Tea leaves, coffee grounds, and eggshells',
                  'Fallen leaves, flowers, and garden waste',
                  'Meat, fish bones, and coconut shells'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 bg-emerald-50/50 -mx-6 -mb-6 p-4">
              <div className="text-[11px] font-bold text-emerald-900 flex items-center space-x-1">
                <Info className="w-3.5 h-3.5 text-emerald-600" />
                <span>Disposal Tip:</span>
              </div>
              <p className="text-[11px] text-emerald-800 mt-0.5">
                Do not tie wet waste inside plastic covers. Hand over directly in a clean green bin.
              </p>
            </div>
          </div>
        </div>

        {/* Category 2: Blue Bin (Dry Waste) */}
        <div className="bg-white rounded-3xl border-2 border-blue-500 shadow-md overflow-hidden flex flex-col justify-between">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-5 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center font-extrabold text-sm">
                02
              </span>
              <span className="text-[10px] bg-white/20 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Blue Bin
              </span>
            </div>
            <h2 className="text-xl font-black tracking-tight flex items-center space-x-2">
              <FileText className="w-6 h-6 text-blue-200" />
              <span>Dry Waste</span>
            </h2>
            <p className="text-xs text-blue-100 mt-1 font-medium">
              Recyclable Non-Organic Material
            </p>
          </div>

          <div className="p-6 space-y-4 text-xs flex-1">
            <div>
              <h4 className="font-bold text-slate-900 mb-2 uppercase tracking-wider text-[11px]">
                What Goes in Blue Bin:
              </h4>
              <ul className="space-y-2">
                {[
                  'Paper, magazines, books, and cartons',
                  'Plastic bottles, clean bags, and packaging',
                  'Cardboard boxes and milk pouches (rinsed)',
                  'Metal cans, foil wrappers, and tins',
                  'Glass bottles, jars, and clean plastics'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 bg-blue-50/50 -mx-6 -mb-6 p-4">
              <div className="text-[11px] font-bold text-blue-900 flex items-center space-x-1">
                <Info className="w-3.5 h-3.5 text-blue-600" />
                <span>Disposal Tip:</span>
              </div>
              <p className="text-[11px] text-blue-800 mt-0.5">
                Rinse milk packets and plastic containers with water before tossing into the dry bin.
              </p>
            </div>
          </div>
        </div>

        {/* Category 3: Red Bin (Hazardous / Mixed) */}
        <div className="bg-white rounded-3xl border-2 border-red-500 shadow-md overflow-hidden flex flex-col justify-between">
          <div className="bg-gradient-to-r from-red-600 to-rose-700 p-5 text-white">
            <div className="flex items-center justify-between mb-2">
              <span className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center font-extrabold text-sm">
                03
              </span>
              <span className="text-[10px] bg-white/20 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                Red Bin
              </span>
            </div>
            <h2 className="text-xl font-black tracking-tight flex items-center space-x-2">
              <ShieldAlert className="w-6 h-6 text-red-200" />
              <span>Hazardous Waste</span>
            </h2>
            <p className="text-xs text-red-100 mt-1 font-medium">
              Sanitary & E-Waste Special Disposal
            </p>
          </div>

          <div className="p-6 space-y-4 text-xs flex-1">
            <div>
              <h4 className="font-bold text-slate-900 mb-2 uppercase tracking-wider text-[11px]">
                What Goes in Red Bin:
              </h4>
              <ul className="space-y-2">
                {[
                  'Expired medicines & medical syringes',
                  'Batteries, tube lights, and CFL bulbs',
                  'Sanitary pads, diapers, and medical cotton',
                  'Chemical bottles, paints, and pesticides',
                  'Small e-waste cables, chargers, and phones'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 bg-red-50/50 -mx-6 -mb-6 p-4">
              <div className="text-[11px] font-bold text-red-900 flex items-center space-x-1">
                <Info className="w-3.5 h-3.5 text-red-600" />
                <span>Disposal Tip:</span>
              </div>
              <p className="text-[11px] text-red-800 mt-0.5">
                Wrap sanitary napkins securely in paper and mark with a red cross icon before handoff.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Do's & Don'ts Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">
            Source Segregation Best Practices (Do's & Don'ts)
          </h3>
          <p className="text-slate-500 text-xs mt-0.5">
            Follow municipal guidelines to avoid compliance violations and fines under Swachh Rules 2026.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          {/* DO's */}
          <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-3">
            <h4 className="font-bold text-emerald-950 text-sm flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <span>Mandatory DO's</span>
            </h4>
            <ul className="space-y-2 text-emerald-900 font-medium">
              <li className="flex items-start space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0" />
                <span>Segregate waste into 2 separate bins (Wet & Dry) at the exact source.</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0" />
                <span>Keep domestic hazardous waste in a wrapped red bag separately.</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 flex-shrink-0" />
                <span>Hand over segregated waste directly to authorized SmartWard collectors.</span>
              </li>
            </ul>
          </div>

          {/* DONT's */}
          <div className="p-5 rounded-2xl bg-red-50/60 border border-red-200 space-y-3">
            <h4 className="font-bold text-red-950 text-sm flex items-center space-x-2">
              <XCircle className="w-5 h-5 text-red-600" />
              <span>Strict DONT's (Violations)</span>
            </h4>
            <ul className="space-y-2 text-red-900 font-medium">
              <li className="flex items-start space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-1.5 flex-shrink-0" />
                <span>Do NOT mix wet food waste with dry paper or plastic packaging.</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-1.5 flex-shrink-0" />
                <span>Do NOT dump garbage on open street corners or vacant plots.</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-1.5 flex-shrink-0" />
                <span>Do NOT burn dry leaves or plastic waste inside residential premises.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

    </div>
  );
};
