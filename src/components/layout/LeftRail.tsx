import React from "react";
import {
  Github,
  Database,
  Box,
  Leaf,
  Package,
  Grid,
  Network,
  Settings,
  HelpCircle,
} from "lucide-react";

export const LeftRail: React.FC = () => {
  const topIcons = [
    { icon: Grid, label: "Dashboard", active: true },
    { icon: Network, label: "Topology" },
    { icon: Database, label: "Databases" },
    { icon: Box, label: "Containers" },
    { icon: Package, label: "Deployments" },
    { icon: Leaf, label: "Environments" },
    { icon: Github, label: "Git Integrations" },
  ];

  const bottomIcons = [
    { icon: Settings, label: "Settings" },
    { icon: HelpCircle, label: "Help & Docs" },
  ];

  return (
    <aside className="w-16 bg-[#0c0d0e] border-r border-[#1a1b1d] flex flex-col justify-between items-center py-4 z-10 shrink-0 select-none">
      {/* Brand logo portion */}
      <div className="flex flex-col items-center gap-6 w-full">
        <div className="h-8 w-8 bg-pink-600 rounded-lg flex items-center justify-center font-bold text-white text-sm shadow-md shadow-pink-500/20">
          RG
        </div>

        {/* Top rail icons group */}
        <nav className="flex flex-col gap-2 w-full px-2" aria-label="Main Navigation">
          {topIcons.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <button
                key={index}
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all group relative ${
                  item.active
                    ? "bg-pink-600/15 text-pink-500 font-medium border border-pink-500/20 shadow-md shadow-pink-500/5"
                    : "text-zinc-500 hover:text-zinc-200 hover:bg-[#121315]"
                }`}
                title={item.label}
              >
                <IconComponent className="h-5 w-5" />
                <span className="sr-only">{item.label}</span>
                
                {/* Tooltip on right hover */}
                <div className="absolute left-14 ml-1 px-2.5 py-1.5 rounded-md bg-[#18191b] border border-[#26282a] text-xs text-zinc-100 opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap z-50 shadow-xl">
                  {item.label}
                </div>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom rail settings/docs group */}
      <div className="flex flex-col gap-2 w-full px-2">
        {bottomIcons.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <button
              key={index}
              className="w-12 h-12 rounded-xl flex items-center justify-center text-zinc-500 hover:text-zinc-200 hover:bg-[#121315] transition-all group relative"
              title={item.label}
            >
              <IconComponent className="h-5 w-5" />
              <span className="sr-only">{item.label}</span>
              
              <div className="absolute left-14 ml-1 px-2.5 py-1.5 rounded-md bg-[#18191b] border border-[#26282a] text-xs text-zinc-100 opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap z-50 shadow-xl">
                {item.label}
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
};
