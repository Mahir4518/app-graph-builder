import React from "react";
import { Handle, Position } from "@xyflow/react";
import { Cpu, Database, AlertCircle, XOctagon, CheckCircle2 } from "lucide-react";
import { NodeData } from "../../types";
import { Badge } from "../ui/badge";

interface CustomNodeWidgetProps {
  data: NodeData;
  selected?: boolean;
}

export const CustomNodeWidget: React.FC<CustomNodeWidgetProps> = ({ data, selected }) => {
  const { label, kind, status, cpu, costPerHour } = data;

  // Status visual attributes matcher
  const statusConfig = {
    Healthy: {
      colorClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      dotClass: "bg-emerald-400 animate-pulse",
      icon: CheckCircle2,
    },
    Degraded: {
      colorClass: "bg-amber-500/10 text-amber-400 border-amber-500/20",
      dotClass: "bg-amber-400",
      icon: AlertCircle,
    },
    Down: {
      colorClass: "bg-rose-500/10 text-rose-400 border-rose-500/20",
      dotClass: "bg-rose-500 animate-ping",
      icon: XOctagon,
    },
  };

  const { colorClass, dotClass } = statusConfig[status || "Healthy"];

  // Kind visual elements
  const kindProps = {
    service: {
      icon: Cpu,
      themeClass: "from-blue-600/10 to-blue-500/5 hover:border-blue-500/30",
      accentBg: "bg-blue-500/10 border-blue-500/20 text-blue-400",
      tagLabel: "Compute Service",
    },
    database: {
      icon: Database,
      themeClass: "from-amber-600/10 to-amber-500/5 hover:border-amber-500/30",
      accentBg: "bg-amber-500/10 border-amber-500/20 text-amber-400",
      tagLabel: "Database Store",
    },
  };

  const currentKind = kindProps[kind || "service"];
  const KindIcon = currentKind.icon;

  return (
    <div
      className={`min-w-[240px] max-w-[280px] bg-[#111213] border rounded-xl p-3.5 transition-all duration-300 shadow-xl font-sans select-none bg-gradient-to-br ${
        currentKind.themeClass
      } ${
        selected
          ? "border-pink-600 ring-2 ring-pink-500/20 shadow-pink-500/15"
          : "border-zinc-800/80 hover:border-zinc-700/80"
      }`}
    >
      {/* Handles */}
      <Handle
        type="target"
        position={Position.Left}
        id="input"
        className="!w-2.5 !h-2.5 !bg-zinc-700 !border-2 !border-[#0c0d0e] hover:!bg-pink-500 transition-colors"
      />
      <Handle
        type="source"
        position={Position.Right}
        id="output"
        className="!w-2.5 !h-2.5 !bg-zinc-700 !border-2 !border-[#0c0d0e] hover:!bg-pink-500 transition-colors"
      />

      {/* Header layout */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-1.5">
          <div className={`p-1.5 rounded-lg ${currentKind.accentBg}`}>
            <KindIcon className="h-3.5 w-3.5" />
          </div>
          <span className="text-[10px] font-mono font-medium tracking-wide text-zinc-400 uppercase">
            {currentKind.tagLabel}
          </span>
        </div>

        {/* Cost rate tag with currency representation */}
        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800/60 text-zinc-400">
          ${costPerHour?.toFixed(2)}/HR
        </span>
      </div>

      {/* Main label text */}
      <div className="mb-3">
        <h3 className="text-zinc-100 font-medium text-sm tracking-tight truncate">
          {label || "Unnamed Resource"}
        </h3>
      </div>

      {/* KPI status row */}
      <div className="flex items-center justify-between mt-2.5 pt-2.5 border-t border-zinc-800/80 gap-2">
        {/* Status chip */}
        <Badge variant="outline" className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border ${colorClass}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
          <span>{status}</span>
        </Badge>

        {/* CPU usage bar mini indicator */}
        <div className="flex items-center gap-1.5 text-right font-mono text-[10px]">
          <span className="text-zinc-500">CPU:</span>
          <span className={`font-semibold ${cpu > 80 ? "text-rose-400" : cpu > 50 ? "text-amber-400" : "text-[#9d4edd]"}`}>
            {cpu}%
          </span>
          {/* Mini line meter */}
          <div className="w-10 h-1 bg-zinc-900 rounded-full overflow-hidden hidden sm:block">
            <div
              className={`h-full ${
                cpu > 80 ? "bg-rose-500" : cpu > 50 ? "bg-amber-500" : "bg-[#9d4edd]"
              }`}
              style={{ width: `${Math.min(100, Math.max(0, cpu))}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
