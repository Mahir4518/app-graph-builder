import type { ChangeEvent } from 'react';
import { useAppStore, type InspectorTab } from '@/store/useAppStore';
import { useGraphStore } from '@/store/useGraphStore';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { StatusPill } from '@/components/inspector/StatusPill';
import type { NodeStatus } from '@/types';

const STATUS_OPTIONS: NodeStatus[] = ['healthy', 'degraded', 'down'];

export function NodeInspector() {
  const selectedNodeId = useAppStore((s) => s.selectedNodeId);
  const activeTab = useAppStore((s) => s.activeInspectorTab);
  const setActiveTab = useAppStore((s) => s.setActiveInspectorTab);

  const nodes = useGraphStore((s) => s.nodes);
  const updateNodeData = useGraphStore((s) => s.updateNodeData);

  const node = nodes.find((n) => n.id === selectedNodeId);

  if (!node) {
    return (
      <div className="flex h-full items-center justify-center p-6 text-center">
        <p className="t-sm text-muted-foreground leading-relaxed">
          Select a node on the canvas<br />to inspect it.
        </p>
      </div>
    );
  }

  const { data } = node;

  const handleSliderChange = (values: number[]) => {
    updateNodeData(node.id, { value: values[0] ?? 0 });
  };

  const handleNumberChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = Number(event.target.value);
    if (Number.isNaN(next)) return;
    updateNodeData(node.id, { value: Math.min(100, Math.max(0, next)) });
  };

  return (
    <div className="flex h-full flex-col">
      {/* ── Inspector header ─────────────────────────────── */}
      <div className="border-b border-border px-3 py-3">
        {/* Section label */}
        <div className="mb-2">
          <span className="font-mono text-2xs font-medium uppercase tracking-widest text-muted-foreground">
            Inspector
          </span>
        </div>

        {/* Node identity row */}
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="t-md truncate font-semibold text-foreground">{data.label}</p>
            <p className="t-xs mt-0.5 font-mono capitalize text-muted-foreground">{data.kind}</p>
          </div>
          <StatusPill status={data.status} className="shrink-0" />
        </div>
      </div>

      {/* ── Status toggle ────────────────────────────────── */}
      <div className="border-b border-border px-3 py-2.5">
        <Label className="mb-1.5 block">Status</Label>
        <div className="flex gap-1.5">
          {STATUS_OPTIONS.map((status) => (
            <Button
              key={status}
              type="button"
              size="sm"
              variant={data.status === status ? 'default' : 'outline'}
              onClick={() => updateNodeData(node.id, { status })}
              className="flex-1 t-xs capitalize"
            >
              {status}
            </Button>
          ))}
        </div>
      </div>

      {/* ── Tabs ─────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto">
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as InspectorTab)}>
          <div className="border-b border-border px-3 pt-2">
            <TabsList className="h-8 w-full rounded-md bg-surface-3 p-0.5">
              <TabsTrigger
                value="config"
                className="flex-1 t-xs rounded-sm data-[state=active]:bg-surface-1 data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              >
                Config
              </TabsTrigger>
              <TabsTrigger
                value="runtime"
                className="flex-1 t-xs rounded-sm data-[state=active]:bg-surface-1 data-[state=active]:text-foreground data-[state=active]:shadow-sm"
              >
                Runtime
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Config tab */}
          <TabsContent value="config" className="space-y-4 px-3 py-3">
            <div className="space-y-1.5">
              <Label htmlFor="node-name">Name</Label>
              <Input
                id="node-name"
                value={data.label}
                onChange={(e) => updateNodeData(node.id, { label: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="node-description">Description</Label>
              <Textarea
                id="node-description"
                rows={3}
                placeholder="What does this service do?"
                value={data.description ?? ''}
                onChange={(e) => updateNodeData(node.id, { description: e.target.value })}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label>Allocation</Label>
                <span className="font-mono text-2xs text-muted-foreground">{data.value}%</span>
              </div>
              <div className="flex items-center gap-3">
                <Slider
                  value={[data.value]}
                  max={100}
                  step={1}
                  onValueChange={handleSliderChange}
                  className="flex-1"
                />
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={data.value}
                  onChange={handleNumberChange}
                  className="w-14 text-center font-mono"
                />
              </div>
            </div>
          </TabsContent>

          {/* Runtime tab */}
          <TabsContent value="runtime" className="px-3 py-3">
            <div className="rounded-md border border-border bg-surface-2 overflow-hidden">
              {[
                { label: 'Kind',     value: data.kind,    mono: false, capitalize: true },
                { label: 'Node ID',  value: node.id,      mono: true,  capitalize: false },
                { label: 'X',        value: String(Math.round(node.position.x)), mono: true,  capitalize: false },
                { label: 'Y',        value: String(Math.round(node.position.y)), mono: true,  capitalize: false },
              ].map(({ label, value, mono, capitalize }, i, arr) => (
                <div
                  key={label}
                  className={[
                    'flex items-center justify-between gap-3 px-3 py-2',
                    i < arr.length - 1 ? 'border-b border-border' : '',
                  ].join(' ')}
                >
                  <span className="t-xs text-muted-foreground shrink-0">{label}</span>
                  <span
                    className={[
                      't-xs truncate text-right',
                      mono ? 'font-mono text-foreground' : 'text-foreground',
                      capitalize ? 'capitalize' : '',
                    ].join(' ')}
                  >
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
