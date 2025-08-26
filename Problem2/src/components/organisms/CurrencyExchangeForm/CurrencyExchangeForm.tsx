import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion, LayoutGroup } from 'framer-motion'
import { cn } from '@/lib/utils'
import { Button } from '@/components/atoms/Button/Button'
import { Select } from '@/components/atoms/Select/Select'
import { Label } from '@/components/atoms/Label'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/atoms/Card'
import { ArrowUpDown, TrendingUp, TrendingDown, DollarSign } from 'lucide-react'
import {
  currencyExchangeSchema,
} from './CurrencyExchangeForm.types'
import type {
  CurrencyExchangeFormProps,
  CurrencyExchangeFormData,
  CurrencyOption
} from './CurrencyExchangeForm.types'
import { getCurrenciesWithIcons } from '@/utils/iconMapping'
import { calculateExchangeRate, getLatestTokenPrice, convertAmount } from '@/data/exchange-rates/token-prices'

// Get currency options from real token price data
const currencyOptions: CurrencyOption[] = getCurrenciesWithIcons()

const selectOptions = currencyOptions.map(currency => ({
  value: currency.value,
  label: currency.label,
  icon: currency.icon
}))

export const CurrencyExchangeForm: React.FC<CurrencyExchangeFormProps> = ({
  onSubmit,
  onSwitch,
  loading = false,
  className,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    getValues,
    trigger
  } = useForm<CurrencyExchangeFormData>({
    resolver: zodResolver(currencyExchangeSchema),
    defaultValues: {
      fromCurrency: '',
      toCurrency: '',
      amount: ''
    }
  })

  const fromCurrency = watch('fromCurrency')
  const toCurrency = watch('toCurrency')
  const amount = watch('amount')

  // Filter options to prevent same currency selection
  const fromCurrencyOptions = selectOptions.filter(option => option.value !== toCurrency)
  const toCurrencyOptions = selectOptions.filter(option => option.value !== fromCurrency)

  const [isAnimating, setIsAnimating] = useState(false)
  const [exchangeResult, setExchangeResult] = useState<number | null>(null)
  const [exchangeRate, setExchangeRate] = useState<number | null>(null)
  const [fromPrice, setFromPrice] = useState<number | null>(null)
  const [toPrice, setToPrice] = useState<number | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Calculate exchange rate and result in real-time
  useEffect(() => {
    if (fromCurrency && toCurrency && amount) {
      const rate = calculateExchangeRate(fromCurrency, toCurrency)
      const fromTokenPrice = getLatestTokenPrice(fromCurrency)
      const toTokenPrice = getLatestTokenPrice(toCurrency)
      
      setExchangeRate(rate)
      setFromPrice(fromTokenPrice?.price || null)
      setToPrice(toTokenPrice?.price || null)
      
      if (rate && !isNaN(Number(amount))) {
        const result = convertAmount(Number(amount), fromCurrency, toCurrency)
        setExchangeResult(result)
      } else {
        setExchangeResult(null)
      }
    } else {
      setExchangeResult(null)
      setExchangeRate(null)
      setFromPrice(null)
      setToPrice(null)
    }
  }, [fromCurrency, toCurrency, amount])

  const handleSwitchCurrencies = () => {
    console.log('🔄 Switch button clicked')
    const currentFrom = getValues('fromCurrency')
    const currentTo = getValues('toCurrency')
    
    console.log('📊 Current values:', { currentFrom, currentTo })
      
    if (currentFrom && currentTo) {
      console.log('✅ Both currencies selected, proceeding with switch')
      setIsAnimating(true)
      
      // Force re-render by clearing values first
      setValue('fromCurrency', '', { shouldValidate: false })
      setValue('toCurrency', '', { shouldValidate: false })
      
      // Then set the swapped values with a small delay to ensure re-render
      setTimeout(() => {
        console.log('🔀 Setting fromCurrency to:', currentTo)
        setValue('fromCurrency', currentTo, { 
          shouldValidate: true, 
          shouldDirty: true, 
          shouldTouch: true 
        })
        
        console.log('🔀 Setting toCurrency to:', currentFrom)
        setValue('toCurrency', currentFrom, { 
          shouldValidate: true, 
          shouldDirty: true, 
          shouldTouch: true 
        })
        
        // Trigger form re-validation
        trigger(['fromCurrency', 'toCurrency'])
        
        // Verify the values were set
        setTimeout(() => {
          const newFrom = getValues('fromCurrency')
          const newTo = getValues('toCurrency')
          console.log('🔍 New values after switch:', { newFrom, newTo })
        }, 100)
      }, 50)
      
      // Reset animation after delay
      setTimeout(() => {
        setIsAnimating(false)
        console.log('🎬 Animation reset complete')
      }, 400)
      
      // Call the onSwitch callback
      console.log('📞 Calling onSwitch callback')
      onSwitch?.()
    } else {
      console.log('❌ Cannot switch - missing currencies:', { currentFrom, currentTo })
    }
  }

  const formVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  const fieldVariants = {
    initial: { opacity: 0, y: 15, scale: 0.95 },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1
    }
  }

  // Removed unused switchButtonVariants



  const onFormSubmit = async (data: CurrencyExchangeFormData) => {
    setIsSubmitting(true)
    // Mock loading delay for better UX
    await new Promise(resolve => setTimeout(resolve, 2000))
    onSubmit(data)
    setIsSubmitting(false)
  }

  return (
    <LayoutGroup>
      <motion.div 
        className={cn('w-full max-w-lg mx-auto px-4 sm:px-0', className)}
        layout
      >
        {/* Enhanced Card with Gradient Background */}
        <motion.div
          layout
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Card className="relative overflow-hidden border-0 shadow-2xl bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
            {/* Decorative Background Elements */}
            <motion.div 
              className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl transform translate-x-16 -translate-y-16"
              animate={{
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <motion.div 
              className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-green-400/20 to-blue-400/20 rounded-full blur-2xl transform -translate-x-12 translate-y-12"
              animate={{
                rotate: [360, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            <CardHeader className="relative z-10 text-center pb-8">
              <motion.div 
                className="flex items-center justify-center mb-4"
                variants={fieldVariants}
                layout
              >
                <motion.div 
                  className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <DollarSign className="h-8 w-8 text-white" />
                </motion.div>
              </motion.div>
              <motion.div variants={fieldVariants} layout>
                <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Currency Exchange
                </CardTitle>
              </motion.div>

            </CardHeader>
            
            <CardContent className="relative z-10 px-4 sm:px-6 md:px-8 pb-6 sm:pb-8">
              <motion.form 
                onSubmit={handleSubmit(onFormSubmit)} 
                className="space-y-6"
                variants={formVariants}
                initial="initial"
                animate="animate"
                layout
              >
                {/* Row 1: From Currency, Switch Button, To Currency */}
                <motion.div 
                  className="space-y-3"
                  variants={fieldVariants}
                  layout
                >
                  {/* Mobile Layout: Stacked Vertically */}
                  <div className="flex flex-col space-y-4 md:hidden">
                    {/* From Currency */}
                    <div className="w-full">
                      <Label htmlFor="fromCurrency" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                        From Currency
                      </Label>
                      <Select
                        options={fromCurrencyOptions}
                        placeholder="Select currency"
                        error={errors.fromCurrency?.message}
                        onChange={(value) => {
                          console.log('🎯 fromCurrency onChange triggered with:', value)
                          setValue('fromCurrency', value, { shouldValidate: true, shouldDirty: true })
                        }}
                        value={fromCurrency}
                        className="h-14 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 rounded-xl transition-all duration-300 hover:shadow-md focus:shadow-lg text-base"
                      />
                    </div>

                    {/* Switch Button - Centered & Simplified */}
                    <div className="flex justify-center py-2">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={handleSwitchCurrencies}
                          disabled={!fromCurrency || !toCurrency || loading || isSubmitting}
                          className={cn(
                            "w-14 h-14 min-h-[44px] min-w-[44px] rounded-full border-2 transition-all duration-300 touch-manipulation",
                            (!fromCurrency || !toCurrency || loading || isSubmitting) 
                              ? "border-gray-300 dark:border-gray-600 bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed"
                              : "border-blue-200 dark:border-blue-700 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl active:shadow-md",
                            isAnimating && "animate-spin"
                          )}
                          title={(!fromCurrency || !toCurrency) ? "Select both currencies to switch" : "Switch currencies"}
                          aria-label="Switch currencies"
                        >
                          <ArrowUpDown className="h-6 w-6" />
                        </Button>
                      </motion.div>
                    </div>

                    {/* To Currency */}
                    <div className="w-full">
                      <Label htmlFor="toCurrency" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                        To Currency
                      </Label>
                      <Select
                        options={toCurrencyOptions}
                        placeholder="Select currency"
                        error={errors.toCurrency?.message}
                        onChange={(value) => {
                          console.log('🎯 toCurrency onChange triggered with:', value)
                          setValue('toCurrency', value, { shouldValidate: true, shouldDirty: true })
                        }}
                        value={toCurrency}
                        className="h-14 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 rounded-xl transition-all duration-300 hover:shadow-md focus:shadow-lg text-base"
                      />
                    </div>
                  </div>

                  {/* Desktop Layout: Horizontal */}
                  <div className="hidden md:flex items-center justify-between gap-4">
                    {/* From Currency */}
                    <div className="flex-1">
                      <Label htmlFor="fromCurrency" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                        From Currency
                      </Label>
                      <Select
                        options={fromCurrencyOptions}
                        placeholder="Select currency"
                        error={errors.fromCurrency?.message}
                        onChange={(value) => {
                          console.log('🎯 fromCurrency onChange triggered with:', value)
                          setValue('fromCurrency', value, { shouldValidate: true, shouldDirty: true })
                        }}
                        value={fromCurrency}
                        className="h-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 rounded-xl transition-all duration-300 hover:shadow-md focus:shadow-lg"
                      />
                    </div>

                    {/* Switch Button - Simplified */}
                    <div className="flex flex-col items-center pt-6">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={handleSwitchCurrencies}
                          disabled={!fromCurrency || !toCurrency || loading || isSubmitting}
                          className={cn(
                            "w-12 h-12 min-h-[44px] min-w-[44px] rounded-full border-2 transition-all duration-300 touch-manipulation",
                            (!fromCurrency || !toCurrency || loading || isSubmitting) 
                              ? "border-gray-300 dark:border-gray-600 bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed"
                              : "border-blue-200 dark:border-blue-700 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl active:shadow-md",
                            isAnimating && "animate-spin"
                          )}
                          title={(!fromCurrency || !toCurrency) ? "Select both currencies to switch" : "Switch currencies"}
                          aria-label="Switch currencies"
                        >
                          <ArrowUpDown className="h-5 w-5" />
                        </Button>
                      </motion.div>
                    </div>

                    {/* To Currency */}
                    <div className="flex-1">
                      <Label htmlFor="toCurrency" className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 block">
                        To Currency
                      </Label>
                      <Select
                        options={toCurrencyOptions}
                        placeholder="Select currency"
                        error={errors.toCurrency?.message}
                        onChange={(value) => {
                          console.log('🎯 toCurrency onChange triggered with:', value)
                          setValue('toCurrency', value, { shouldValidate: true, shouldDirty: true })
                        }}
                        value={toCurrency}
                        className="h-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 rounded-xl transition-all duration-300 hover:shadow-md focus:shadow-lg"
                      />
                    </div>
                  </div>
                  {/* Error messages */}
                  {errors.fromCurrency && (
                    <p className="text-sm text-red-500">{errors.fromCurrency.message}</p>
                  )}
                  {errors.toCurrency && (
                    <p className="text-sm text-red-500">{errors.toCurrency.message}</p>
                  )}
                </motion.div>

                {/* Row 2: Amount Input */}
                <motion.div 
                  className="space-y-3 sm:space-y-4"
                  variants={fieldVariants}
                  layout
                >
                  <Label htmlFor="amount" className="text-sm sm:text-base font-semibold text-gray-700 dark:text-gray-300">
                    Amount
                  </Label>
                  <motion.div
                    whileHover={{ scale: 1.01 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="Enter amount to convert"
                      className="w-full h-14 sm:h-16 text-base sm:text-lg font-medium bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-gray-200 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 rounded-xl px-4 py-3 transition-all duration-300 hover:shadow-md focus:shadow-lg focus:outline-none"
                      {...register('amount')}
                    />
                  </motion.div>
                  {errors.amount && (
                    <p className="text-sm text-red-500">{errors.amount.message}</p>
                  )}
                  {/* Display converted amount */}
                  {exchangeResult && fromCurrency && toCurrency && (
                    <motion.div 
                      className="text-right text-base sm:text-lg md:text-xl font-semibold text-gray-700 dark:text-gray-300 px-2 py-1"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      ≈ {exchangeResult.toFixed(6)} {toCurrency}
                    </motion.div>
                  )}
                </motion.div>

                {/* Row 3: Exchange Rate Information */}
                {fromCurrency && toCurrency && exchangeRate && (
                  <motion.div 
                    className="space-y-3 sm:space-y-4"
                    variants={fieldVariants}
                    layout
                  >
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl p-4 sm:p-6 border border-blue-200 dark:border-blue-700">
                      {/* Main exchange rate - responsive layout */}
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600 dark:text-blue-400" />
                          <span className="text-sm sm:text-base font-medium text-gray-700 dark:text-gray-300">
                            Exchange Rate
                          </span>
                        </div>
                        <div className="text-base sm:text-lg md:text-xl font-bold text-blue-600 dark:text-blue-400 break-all">
                          1 {fromCurrency} = {exchangeRate.toFixed(6)} {toCurrency}
                        </div>
                      </div>
                      
                      {/* Additional rate info - mobile optimized */}
                      <div className="mt-3 sm:mt-4 text-xs sm:text-sm text-gray-500 dark:text-gray-400 space-y-2 sm:space-y-0 sm:flex sm:items-center sm:justify-between">
                        <span className="block sm:inline">Last updated: {new Date().toLocaleTimeString()}</span>
                        {fromPrice && toPrice && (
                          <span className="block sm:inline">Spread: {Math.abs(((fromPrice - toPrice) / fromPrice) * 100).toFixed(2)}%</span>
                        )}
                      </div>
                      
                      {/* Individual currency prices - mobile-first grid */}
                      <div className="mt-4 sm:mt-5 space-y-2 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-4">
                        {fromCurrency && fromPrice && (
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 p-2 sm:p-0 bg-white/50 dark:bg-gray-800/50 rounded-lg sm:bg-transparent sm:dark:bg-transparent">
                            <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                            <span className="break-all">1 {fromCurrency} = ${fromPrice.toFixed(6)}</span>
                          </div>
                        )}
                        {toCurrency && toPrice && (
                          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-600 dark:text-gray-400 p-2 sm:p-0 bg-white/50 dark:bg-gray-800/50 rounded-lg sm:bg-transparent sm:dark:bg-transparent">
                            <TrendingDown className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                            <span className="break-all">1 {toCurrency} = ${toPrice.toFixed(6)}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Row 4: Submit Button */}
                <motion.div 
                  className="space-y-3 sm:space-y-4 pt-2"
                  variants={fieldVariants}
                  layout
                >
                  <Button
                    type="submit"
                    disabled={!fromCurrency || !toCurrency || !amount || loading || isSubmitting}
                    className={cn(
                      "w-full h-14 sm:h-16 text-base sm:text-lg font-semibold rounded-xl transition-all duration-300 touch-manipulation",
                      (!fromCurrency || !toCurrency || !amount || loading || isSubmitting)
                        ? "bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 active:from-blue-800 active:to-purple-800 text-white shadow-lg hover:shadow-xl active:shadow-md transform hover:scale-[1.02] active:scale-[0.98]"
                    )}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-2 sm:gap-3">
                        <motion.div
                          className="w-5 h-5 sm:w-6 sm:h-6 border-2 border-white border-t-transparent rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                        <span className="text-base sm:text-lg">Converting...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2 sm:gap-3">
                        <DollarSign className="h-5 w-5 sm:h-6 sm:w-6" />
                        <span className="text-base sm:text-lg">Convert Currency</span>
                      </div>
                    )}
                  </Button>
                </motion.div>
              </motion.form>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </LayoutGroup>
  )
}

CurrencyExchangeForm.displayName = 'CurrencyExchangeForm'