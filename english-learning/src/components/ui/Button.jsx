import { cn } from '@/utils/cn'

export function Button({ children, variant = 'default', size = 'default', className, ...props }) {
  const baseStyles = 'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-950 disabled:opacity-50 disabled:pointer-events-none'

  const variants = {
    default: 'bg-purple-600 text-white hover:bg-purple-700',
    outline: 'border-2 border-slate-700 text-slate-100 hover:bg-slate-800',
    ghost: 'text-slate-300 hover:bg-slate-800 hover:text-slate-100',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  }

  const sizes = {
    default: 'h-10 px-4 py-2',
    sm: 'h-8 px-3 text-sm',
    lg: 'h-12 px-6 text-lg',
    icon: 'h-10 w-10',
  }

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
}
