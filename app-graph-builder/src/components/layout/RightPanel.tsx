import { useAppStore } from '@/store/useAppStore';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import { RightPanelContent } from '@/components/layout/RightPanelContent';

/*
 * RightPanel — visual wrapper only.
 *
 * Design tokens applied here:
 *   panel bg   : #0c0d0e
 *   card bg    : #111213   (applied via CSS class on the inner wrapper)
 *   border     : border-zinc-800/80
 *   elevation  : shadow-[0_1px_3px_rgba(0,0,0,0.4)]
 *
 * The [&_...] selectors below cascade the token system into child
 * components (inputs, badges, section cards) without touching their
 * individual files, per the strict-file-scope rule.
 */
export function RightPanel() {
  const isMobilePanelOpen = useAppStore((s) => s.isMobilePanelOpen);
  const setMobilePanelOpen = useAppStore((s) => s.setMobilePanelOpen);

  /* Shared className for the panel inner wrapper */
  const panelCls = [
    /* Structural */
    'flex h-full flex-col',
    /* Surface + elevation */
    'bg-[#0c0d0e]',
    'border-zinc-800/80',
    /* ── Cascade: section separators ──────────────────────── */
    '[&_.panel-section]:border-b [&_.panel-section]:border-zinc-800/60',
    '[&_.panel-section]:pb-4 [&_.panel-section]:mb-5',
    /* ── Cascade: inputs & textareas ──────────────────────── */
    '[&_input]:rounded-lg [&_input]:border-zinc-800/80',
    '[&_input]:bg-[#111213]',
    '[&_input:focus]:border-pink-500/40 [&_input:focus]:ring-0 [&_input:focus]:outline-none',
    '[&_textarea]:rounded-lg [&_textarea]:border-zinc-800/80',
    '[&_textarea]:bg-[#111213]',
    '[&_textarea:focus]:border-pink-500/40 [&_textarea:focus]:ring-0 [&_textarea:focus]:outline-none',
    /* ── Cascade: badges / small mono labels ──────────────── */
    '[&_.badge]:rounded-md [&_.badge]:font-mono [&_.badge]:text-[10px]',
  ].join(' ');

  return (
    <>
      {/* Desktop — static docked aside */}
      <aside
        className={[
          'hidden w-72 shrink-0 flex-col lg:flex',
          'border-l border-zinc-800/80',
          'bg-[#0c0d0e]',
          'shadow-[0_1px_3px_rgba(0,0,0,0.4)]',
        ].join(' ')}
      >
        <div className={panelCls}>
          <RightPanelContent />
        </div>
      </aside>

      {/* Mobile / small screens — slide-over drawer */}
      <Sheet open={isMobilePanelOpen} onOpenChange={setMobilePanelOpen}>
        <SheetContent
          side="right"
          className={[
            'w-72 p-0 lg:hidden',
            'border-l border-zinc-800/80',
            'bg-[#0c0d0e]',
          ].join(' ')}
        >
          <div className={panelCls}>
            <RightPanelContent />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
