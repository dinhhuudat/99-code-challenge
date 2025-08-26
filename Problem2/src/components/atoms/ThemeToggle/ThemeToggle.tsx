import React from 'react'
import { Sun, Moon } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTheme } from '@/contexts/ThemeContext'
import type { ThemeToggleProps } from '@/contexts/ThemeContext.types'
import { cn } from '@/lib/utils'

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className,
  size = 'default',
}) => {
  const { theme, setTheme, isTransitioning } = useTheme()

  const cycleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  const getIcon = () => {
    return theme === 'light' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />
  }

  const getLabel = () => {
    return theme === 'light' ? 'Light' : 'Dark'
  }

  const getSwitchPosition = () => {
    return theme === 'light' ? 0 : 1
  }

  return (
    <div className={cn('flex items-center gap-3', className)}>
      {/* Switch Container */}
      <div className="relative">
        <motion.button
          onClick={cycleTheme}
          disabled={isTransitioning}
          className={cn(
            'relative flex items-center justify-between',
            'w-16 h-10 px-1 rounded-full',
            'bg-gray-200 dark:bg-gray-700',
            'border-2 border-gray-300 dark:border-gray-600',
            'transition-colors duration-300 ease-in-out',
            'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
            'hover:bg-gray-300 dark:hover:bg-gray-600',
            isTransitioning && 'opacity-75 cursor-wait'
          )}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          title={`Current: ${getLabel()} mode`}
        >
          {/* Switch Track Icons */}
          <div className="flex items-center justify-between w-full px-1">
            <Sun className="h-3 w-3 text-yellow-500 opacity-50" />
            <Moon className="h-3 w-3 text-blue-400 opacity-50" />
          </div>
          
          {/* Switch Thumb */}
          <motion.div
            className={cn(
              'absolute top-1 left-1',
              'w-8 h-8 rounded-full',
              'bg-white dark:bg-gray-200',
              'shadow-lg border border-gray-200 dark:border-gray-300',
              'flex items-center justify-center',
              'z-10'
            )}
            animate={{
              x: getSwitchPosition() * 20, // 20px spacing for two positions
            }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 30,
              mass: 0.8
            }}
          >
            <motion.div
              className="text-gray-700"
              initial={{ scale: 1 }}
              animate={{ scale: isTransitioning ? 0.9 : 1 }}
              transition={{ duration: 0.2 }}
            >
              {getIcon()}
            </motion.div>
          </motion.div>
        </motion.button>
      </div>
      
      {/* Label */}
      {size !== 'icon' && (
        <motion.span 
          className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden sm:inline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {getLabel()}
        </motion.span>
      )}
    </div>
  )
}

ThemeToggle.displayName = 'ThemeToggle'