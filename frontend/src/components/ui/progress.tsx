import * as React from 'react'
import { cn } from '@/utils/cn'

type ProgressProps = React.HTMLAttributes<HTMLDivElement> & {
    value?: number
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
    ({ className, value = 0, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(
                    'relative h-2 w-full overflow-hidden rounded-full bg-gray-200',
                    className
                )}
                {...props}
            >
                <div
                    className="h-full bg-gradient-to-r from-blue-600 to-yellow-500 transition-all duration-300"
                    style={{ width: `${value}%` }}
                />
            </div>
        )
    }
)

Progress.displayName = 'Progress'
