import React from "react";
import { Trash2, X, Layers2, Landmark } from "lucide-react";
import { useGraphStore } from "../../store/graphStore";
import { useUIStore } from "../../store/uiStore";
import { NodeStatus, NodeKind } from "../../types";

// Import custom shadcn ui components
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Slider } from "../ui/slider";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

export const NodeInspector: React.FC = () => {
  const { selectedNodeId, setSelectedNodeId, activeInspectorTab, setActiveInspectorTab } = useUIStore();
  const { nodes, updateNodeData, deleteSelectedNode } = useGraphStore();

  // Find the selected node object
  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  if (!selectedNode) {
    return (
      <div className="flex flex-col items-center justify-center h-48 text-center px-4 font-sans border border-dashed border-zinc-800 rounded-xl bg-zinc-950/20 py-8">
        <Layers2 className="h-8 w-8 text-zinc-600 mb-2.5" />
        <p className="text-xs text-zinc-400 font-medium">No selected component node</p>
        <p className="text-[11px] text-zinc-600 mt-1 max-w-[180px]">
          Click on any active node in the flow graph to inspect and edit its live telemetry.
        </p>
      </div>
    );
  }

  const { label, kind, status, cpu, memory, disk, region, costPerHour, description } = selectedNode.data;

  // Handle name input modifications
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateNodeData(selectedNode.id, { label: e.target.value });
  };

  // Handle description change
  const handleDescriptionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    updateNodeData(selectedNode.id, { description: e.target.value });
  };

  // Two-way synced CPU value change
  const handleCPUChange = (valStr: string) => {
    let num = parseInt(valStr, 10);
    if (isNaN(num)) num = 0;
    // Bound CPU value safely within 0 - 100 % bounds
    const safeNum = Math.min(100, Math.max(0, num));
    updateNodeData(selectedNode.id, { cpu: safeNum });
  };

  // Status toggle helper
  const handleStatusSelect = (newStatus: NodeStatus) => {
    updateNodeData(selectedNode.id, { status: newStatus });
  };

  // Kind toggle helper
  const handleKindSelect = (newKind: NodeKind) => {
    const cost = newKind === "service" ? 0.04 : 0.12;
    const defaultMemory = newKind === "service" ? "1GB" : "4GB";
    const defaultDisk = newKind === "service" ? "20GB" : "120GB";
    updateNodeData(selectedNode.id, {
      kind: newKind,
      costPerHour: cost,
      memory: defaultMemory,
      disk: defaultDisk,
    });
  };

  // Delete current node and deselect
  const handleDelete = () => {
    deleteSelectedNode(selectedNode.id);
    setSelectedNodeId(null);
  };

  const statusBadges = [
    { value: "Healthy" as NodeStatus, label: "Healthy", activeClass: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" },
    { value: "Degraded" as NodeStatus, label: "Degraded", activeClass: "bg-amber-500/10 border-amber-500/30 text-amber-400" },
    { value: "Down" as NodeStatus, label: "Down", activeClass: "bg-rose-500/10 border-rose-500/30 text-rose-400" },
  ];

  return (
    <div className="space-y-4.5 font-sans" id="node-inspector-form">
      {/* Inspector node header title */}
      <div className="flex items-center justify-between pb-3.5 border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-widest font-mono text-zinc-500">
            Node Inspector ({selectedNode.id})
          </span>
        </div>
        
        {/* Deselect close action */}
        <button
          onClick={() => setSelectedNodeId(null)}
          className="p-1 rounded-md text-zinc-500 hover:text-zinc-200 hover:bg-[#18191b] transition-all cursor-pointer"
          title="Clear selection"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Visual Kind and Cost segment */}
      <div className="p-3.5 bg-[#0d0e0f] border border-zinc-800 mb-2.5 rounded-xl flex items-center justify-between gap-4">
        <div>
          <span className="text-[10px] text-zinc-500 block uppercase tracking-wider font-mono">Resource Type</span>
          <div className="flex gap-1.5 mt-1.5">
            <Button
              variant={kind === "service" ? "default" : "outline"}
              onClick={() => handleKindSelect("service")}
              size="sm"
              className={kind === "service" ? "bg-blue-600/15 border-blue-500/40 text-blue-400 shadow-md h-7 px-2.5 text-[11px] font-medium" : "h-7 px-2.5 text-[11px] font-medium text-zinc-400 hover:text-zinc-200 border-zinc-800"}
            >
              Service
            </Button>
            <Button
              variant={kind === "database" ? "default" : "outline"}
              onClick={() => handleKindSelect("database")}
              size="sm"
              className={kind === "database" ? "bg-amber-600/15 border-amber-500/40 text-amber-400 shadow-md h-7 px-2.5 text-[11px] font-medium" : "h-7 px-2.5 text-[11px] font-medium text-zinc-400 hover:text-zinc-200 border-zinc-800"}
            >
              Database
            </Button>
          </div>
        </div>

        <div className="text-right">
          <span className="text-[10px] text-zinc-500 block uppercase tracking-wider font-mono">Cost Profile</span>
          <span className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-1 rounded bg-zinc-900 border border-zinc-800 text-zinc-200 font-mono text-xs font-semibold shadow-inner">
            <Landmark className="h-3 w-3 text-pink-500/80" />
            ${costPerHour?.toFixed(2)}/HR
          </span>
        </div>
      </div>

      {/* Live status state toggler */}
      <div className="space-y-1.5">
        <label className="text-[11px] font-mono text-zinc-400 uppercase tracking-widest font-semibold block">
          Platform Status
        </label>
        <div className="grid grid-cols-3 gap-2">
          {statusBadges.map((badge) => {
            const isSelected = status === badge.value;
            return (
              <Button
                key={badge.value}
                variant={isSelected ? "default" : "outline"}
                onClick={() => handleStatusSelect(badge.value)}
                className={`py-2 text-[11px] font-medium border rounded-lg text-center transition-all h-auto cursor-pointer ${
                  isSelected
                    ? `${badge.activeClass} ring-2 ring-pink-500/15 font-semibold bg-[#111213]`
                    : "bg-transparent border-zinc-800/80 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/20"
                }`}
              >
                {badge.label}
              </Button>
            );
          })}
        </div>
      </div>

      {/* Primary configuration Tabs */}
      <Tabs
        value={activeInspectorTab}
        onValueChange={(val) => setActiveInspectorTab(val as "Config" | "Runtime")}
        className="mt-4"
      >
        <TabsList>
          <TabsTrigger value="Config">Config</TabsTrigger>
          <TabsTrigger value="Runtime">Runtime</TabsTrigger>
        </TabsList>

        {/* Tab A: Config Contents */}
        <TabsContent value="Config" className="space-y-4 pt-2">
          {/* Component Name edit */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block font-semibold">
              Resource Name
            </label>
            <Input
              type="text"
              value={label || ""}
              onChange={handleNameChange}
              placeholder="e.g. redis-broker"
              className="w-full"
            />
          </div>

          {/* Description editing Area */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block font-semibold">
              Operational Log
            </label>
            <Textarea
              value={description || ""}
              onChange={handleDescriptionChange}
              placeholder="Component topology description goes here..."
              rows={3}
              className="w-full"
            />
          </div>

          {/* Two-Way Synced Range & Input for CPU */}
          <div className="space-y-2 p-3.5 bg-[#0a0b0c] border border-zinc-800/60 rounded-xl">
            <div className="flex items-center justify-between">
              <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 font-semibold">
                Compute Allocation (CPU)
              </label>
              {/* Numeric display text input linked to slider for total agreement */}
              <div className="flex items-center gap-1.5">
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={cpu || 0}
                  onChange={(e) => handleCPUChange(e.target.value)}
                  className="w-12 text-center bg-[#111213] text-[11px] font-semibold font-mono text-[#9d4edd] border border-zinc-800 focus:border-zinc-700 rounded p-1 outline-none transition-all h-7 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <span className="text-[10px] text-zinc-500 font-mono">%</span>
              </div>
            </div>

            {/* Radix Slider (0-100) input with gradient style */}
            <div className="flex items-center gap-3 py-1.5">
              <span className="text-[9px] font-mono text-zinc-600">0%</span>
              <Slider
                min={0}
                max={100}
                value={[cpu || 0]}
                onValueChange={([val]) => handleCPUChange(val.toString())}
                className="flex-1"
              />
              <span className="text-[9px] font-mono text-zinc-600">100%</span>
            </div>
          </div>
        </TabsContent>

        {/* Tab B: Runtime Hardware details */}
        <TabsContent value="Runtime" className="space-y-4 pt-2">
          {/* Region select mock configuration */}
          <div className="space-y-1.5">
            <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block font-semibold">
              Deployment Region
            </label>
            <select
              value={region || "us-east-1"}
              onChange={(e) => updateNodeData(selectedNode.id, { region: e.target.value })}
              className="w-full bg-[#111213] text-xs text-zinc-300 border border-zinc-800 focus:border-zinc-600 focus:text-zinc-100 rounded-lg px-3 py-2 outline-none font-sans transition-all cursor-pointer"
            >
              <option value="us-east-1">us-east-1 (N. Virginia)</option>
              <option value="us-west-1">us-west-1 (California)</option>
              <option value="eu-central-1">eu-central-1 (Frankfurt)</option>
              <option value="ap-southeast-1">ap-southeast-1 (Singapore)</option>
            </select>
          </div>

          {/* Hardware row */}
          <div className="grid grid-cols-2 gap-3">
            {/* RAM input field */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block font-semibold">
                Memory Size
              </label>
              <Input
                type="text"
                value={memory || ""}
                onChange={(e) => updateNodeData(selectedNode.id, { memory: e.target.value })}
                placeholder="e.g. 512MB, 16GB"
                className="w-full text-xs"
              />
            </div>

            {/* SSD disk storage input field */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block font-semibold">
                Disk capacity
              </label>
              <Input
                type="text"
                value={disk || ""}
                onChange={(e) => updateNodeData(selectedNode.id, { disk: e.target.value })}
                placeholder="e.g. 10GB, 500GB"
                className="w-full text-xs"
              />
            </div>
          </div>

          {/* Simulated server logs mock */}
          <div className="p-3 bg-black rounded-lg border border-zinc-900 font-mono text-[9px] text-[#80ed99] space-y-1 select-text">
            <div className="text-zinc-500 border-b border-zinc-900 pb-1 flex justify-between">
              <span>SYSTEM DIAGNOSTIC STREAM</span>
              <span className="animate-pulse">● LIVE</span>
            </div>
            <p>[00:14:04] bootstrap: system successfully initialized</p>
            <p>[00:14:04] query: telemetry ping acknowledged (OK)</p>
            <p>[00:14:05] metrics: cpu_usage={cpu}%, cost_per_hr=${costPerHour}</p>
          </div>
        </TabsContent>
      </Tabs>

      {/* Delete trigger actions panel */}
      <div className="pt-4.5 border-t border-zinc-800/80 mt-6 shrink-0">
        <Button
          variant="destructive"
          onClick={handleDelete}
          className="w-full text-xs font-semibold py-5 rounded-xl cursor-pointer"
          title="Delete current node from layout schema"
        >
          <Trash2 className="h-4.5 w-4.5" />
          <span>Remove Component Node</span>
        </Button>
      </div>
    </div>
  );
};
