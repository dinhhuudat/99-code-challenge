import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { AlertProps } from './Alert.types'
import { AlertTriangle, CheckCircle, Info, X, XCircle } from 'lucide-react'

const alertVariants = {
  default: {
    container: 'border border-gray-200 dark:border-gray-800 bg-background text-foreground',
    icon: Info,
  },
  destructive: {
    container: 'border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive',
    icon: XCircle,
  },
  success: {
    container: 'border-green-500/50 bg-green-50 dark:bg-green-950/50 text-green-700 dark:text-green-400 [&>svg]:text-green-600 dark:[&>svg]:text-green-400',
    icon: CheckCircle,
  },
  warning: {
    container: 'border-yellow-500/50 text-yellow-700 dark:text-yellow-400 [&>svg]:text-yellow-600 dark:[&>svg]:text-yellow-400',
    icon: AlertTriangle,
  },
}

export const Alert: React.FC<AlertProps> = ({
  variant = 'default',
  title,
  children,
  className,
  onClose,
  closable = false,
}) => {
  const { container, icon: Icon } = alertVariants[variant]

  const animationVariants = {
    initial: { 
      opacity: 0, 
      scale: 0.95, 
      y: -10,
      filter: 'blur(4px)'
    },
    animate: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      filter: 'blur(0px)'
    },
    exit: { 
      opacity: 0, 
      scale: 0.95, 
      y: -10,
      filter: 'blur(4px)'
    }
  }

  const iconVariants = {
    initial: { scale: 0, rotate: -180 },
    animate: { 
      scale: 1, 
      rotate: 0
    },
    exit: { scale: 0, rotate: 180 }
  }

  const contentVariants = {
    initial: { opacity: 0, x: -10 },
    animate: { 
      opacity: 1, 
      x: 0
    },
    exit: { opacity: 0, x: 10 }
  }

  return (
    <motion.div
      variants={animationVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      layout
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 25,
        mass: 0.8
      }}
      className={cn(
        'relative w-full rounded-lg border p-4 z-50 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground',
        '[&>svg~*]:pl-7',
        container,
        className
      )}
      role="alert"
    >
      <motion.div
        variants={iconVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <Icon className="h-4 w-4" />
      </motion.div>
      {closable && onClose && (
        <motion.button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
          aria-label="Close alert"
          whileHover={{ scale: 1.1, opacity: 1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 0.7, 
            scale: 1,
            transition: { delay: 0.2 }
          }}
          exit={{ opacity: 0, scale: 0 }}
        >
          <X className="h-4 w-4" />
        </motion.button>
      )}
      <motion.div 
        className={closable ? 'pr-8' : ''}
        variants={contentVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        {title && (
          <motion.h5 
            className="mb-1 font-medium leading-none tracking-tight"
            initial={{ opacity: 0, y: -5 }}
            animate={{ 
              opacity: 1, 
              y: 0,
              transition: { delay: 0.2 }
            }}
            exit={{ opacity: 0, y: -5 }}
          >
            {title}
          </motion.h5>
        )}
        {children && (
          <motion.div 
            className="text-sm [&_p]:leading-relaxed"
            initial={{ opacity: 0, y: 5 }}
            animate={{ 
              opacity: 1, 
              y: 0,
              transition: { delay: 0.25 }
            }}
            exit={{ opacity: 0, y: 5 }}
          >
            {children}
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}

Alert.displayName = 'Alert'