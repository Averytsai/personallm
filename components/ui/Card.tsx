'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { clsx } from 'clsx'

interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode
  variant?: 'default' | 'elevated' | 'outlined' | 'gradient'
  hover?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function Card({
  children,
  variant = 'default',
  hover = false,
  padding = 'md',
  className,
  ...props
}: CardProps) {
  const variants = {
    default: 'bg-nb-surface border border-nb-border',
    elevated: 'bg-nb-surface border border-nb-border shadow-lg shadow-black/20',
    outlined: 'bg-transparent border-2 border-nb-border',
    gradient: 'bg-gradient-to-br from-nb-surface to-nb-surface-light border border-nb-border',
  }

  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-5',
    lg: 'p-6',
  }

  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      className={clsx(
        'rounded-2xl overflow-hidden transition-all duration-300',
        variants[variant],
        paddings[padding],
        hover && 'cursor-pointer hover:border-nb-primary hover:shadow-lg hover:shadow-nb-primary/10',
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}

// Card 子組件
Card.Header = function CardHeader({ 
  children, 
  className = '' 
}: { 
  children: React.ReactNode
  className?: string 
}) {
  return (
    <div className={`flex items-center justify-between mb-4 ${className}`}>
      {children}
    </div>
  )
}

Card.Title = function CardTitle({ 
  children, 
  className = '' 
}: { 
  children: React.ReactNode
  className?: string 
}) {
  return (
    <h3 className={`font-display font-semibold text-lg text-nb-text ${className}`}>
      {children}
    </h3>
  )
}

Card.Description = function CardDescription({ 
  children, 
  className = '' 
}: { 
  children: React.ReactNode
  className?: string 
}) {
  return (
    <p className={`text-sm text-nb-text-muted ${className}`}>
      {children}
    </p>
  )
}

Card.Footer = function CardFooter({ 
  children, 
  className = '' 
}: { 
  children: React.ReactNode
  className?: string 
}) {
  return (
    <div className={`flex items-center justify-between mt-4 pt-4 border-t border-nb-border ${className}`}>
      {children}
    </div>
  )
}

