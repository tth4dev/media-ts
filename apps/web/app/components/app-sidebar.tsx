import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from '@mediats/ui';
import { useState } from 'react';
import { NavLink } from 'react-router';

const navigation = [
  { to: '/', label: 'Overview' },
  { to: '/monorepo', label: 'Monorepo guide' },
  { to: '/workflow', label: 'Agentic workflow' },
];

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Documentation" className="space-y-1">
      {navigation.map((item) => (
        <NavLink
          className={({ isActive }) =>
            [
              'block rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
              isActive
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-slate-100 hover:text-foreground',
            ].join(' ')
          }
          key={item.to}
          onClick={onNavigate}
          to={item.to}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export function AppSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-card p-6 lg:flex lg:flex-col">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            MediaTS
          </p>
          <h1 className="mt-2 text-lg font-semibold">Workspace guide</h1>
        </div>
        <div className="mt-8">
          <NavigationLinks />
        </div>
        <p className="mt-auto text-xs leading-5 text-muted-foreground">
          Durable context for people and coding agents.
        </p>
      </aside>

      <Dialog onOpenChange={setOpen} open={open}>
        <DialogTrigger className="fixed left-4 top-4 z-40 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:hidden">
          Navigation
        </DialogTrigger>
        <DialogContent className="max-w-xs p-0">
          <div className="border-b border-slate-200 p-5">
            <DialogTitle className="text-lg font-semibold">
              MediaTS guide
            </DialogTitle>
          </div>
          <div className="p-3">
            <NavigationLinks onNavigate={() => setOpen(false)} />
          </div>
          <div className="border-t border-slate-200 p-3">
            <DialogClose className="w-full rounded-md px-3 py-2 text-left text-sm font-medium text-muted-foreground hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              Close navigation
            </DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
