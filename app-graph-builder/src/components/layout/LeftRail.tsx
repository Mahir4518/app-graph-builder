import { Github, Database, Box, Leaf, Boxes, LayoutGrid, Network } from 'lucide-react';

const RAIL_ICONS = [
  { Icon: Boxes,      label: 'Overview',  active: false },
  { Icon: LayoutGrid, label: 'Apps',      active: true  },
  { Icon: Network,    label: 'Graph',     active: false },
  { Icon: Database,   label: 'Databases', active: false },
  { Icon: Box,        label: 'Packages',  active: false },
  { Icon: Leaf,       label: 'Deploys',   active: false },
  { Icon: Github,     label: 'GitHub',    active: false },
];

export function LeftRail() {
  return (
    <nav
      className={[
        'flex w-12 shrink-0 flex-col items-center gap-0.5',
        'border-r border-zinc-800/80',
        'bg-[#0c0d0e]',
        'py-2',
      ].join(' ')}
      aria-label="Main navigation"
    >
      {/* Logo block — ring glow */}
      <div
        className={[
          'mb-1 flex h-7 w-7 items-center justify-center rounded-lg',
          'bg-pink-600 text-white',
          'ring-1 ring-pink-500/30',
          'shadow-[0_1px_3px_rgba(0,0,0,0.4)]',
        ].join(' ')}
        aria-hidden="true"
      >
        <Boxes className="h-3.5 w-3.5" />
      </div>

      <div className="my-1 h-px w-6 bg-zinc-800/80" aria-hidden="true" />

      {RAIL_ICONS.map(({ Icon, label, active }, index) => (
        <button
          key={index}
          type="button"
          title={label}
          aria-label={label}
          className={[
            'group relative flex h-8 w-8 items-center justify-center rounded-lg',
            'transition-colors duration-150',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/50',
            active
              /* Active — more visible pink tint */
              ? 'border border-pink-500/25 bg-pink-500/10 text-pink-400'
              /* Default */
              : 'text-zinc-500 hover:bg-[#18191b] hover:text-zinc-300',
          ].join(' ')}
        >
          <Icon className="h-4 w-4" />

          {/* Tooltip — elevation token */}
          <span
            className={[
              'pointer-events-none absolute left-full z-50 ml-2',
              'whitespace-nowrap rounded-lg',
              'border border-zinc-800/80',
              'bg-[#18191b]',
              'shadow-[0_1px_3px_rgba(0,0,0,0.4)]',
              'px-2.5 py-1.5',
              'font-sans text-xs text-zinc-300',
              'opacity-0 translate-x-1',
              'transition-all duration-150',
              'group-hover:opacity-100 group-hover:translate-x-0',
            ].join(' ')}
            role="tooltip"
          >
            {label}
          </span>
        </button>
      ))}
    </nav>
  );
}
