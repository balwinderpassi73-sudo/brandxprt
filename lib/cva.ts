// Simple replacement for class-variance-authority
import { cn } from "@/lib/utils"

type ClassValue = string | number | boolean | undefined | null
type ClassArray = ClassValue[]
type ClassDictionary = Record<string, any>
type ClassProp = ClassValue | ClassArray | ClassDictionary

export interface VariantProps<T extends (...args: any) => any> {
  [key: string]: any
}

export interface CVAConfig {
  variants?: Record<string, Record<string, ClassProp>>
  defaultVariants?: Record<string, any>
}

export function cva(base: ClassProp, config?: CVAConfig) {
  return (props?: Record<string, any>) => {
    if (!config || !props) return cn(base)

    const { variants = {}, defaultVariants = {} } = config
    const classes: ClassProp[] = [base]

    // Apply variants
    Object.keys(variants).forEach((variantKey) => {
      const variantValue = props[variantKey] ?? defaultVariants[variantKey]
      if (variantValue && variants[variantKey][variantValue]) {
        classes.push(variants[variantKey][variantValue])
      }
    })

    return cn(...classes)
  }
}

export type { VariantProps }
