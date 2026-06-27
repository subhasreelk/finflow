import { NavLink } from 'react-router-dom'

const links = [
  { to: '/',          icon: 'ti-home',      label: 'Home'      },
  { to: '/expenses',  icon: 'ti-list',      label: 'Expenses'  },
  { to: '/budget',    icon: 'ti-wallet',    label: 'Budget'    },
  { to: '/analytics', icon: 'ti-chart-bar', label: 'Analytics' },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#0e0e0e] border-t border-white/10 grid grid-cols-4 py-2 pb-safe z-50">
      {links.map(({ to, icon, label }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 py-1 text-xs font-body transition-colors ${
              isActive ? 'text-green' : 'text-white/30'
            }`
          }
        >
          <i className={`ti ${icon} text-xl`} aria-hidden="true" />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}