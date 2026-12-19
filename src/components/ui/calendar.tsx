import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react'
import { DayPicker, DayPickerProps } from 'react-day-picker'
import { cn } from '@/lib/utils'
import { buttonVariants } from '@/components/ui/button'

export type CalendarProps = DayPickerProps

const chevrons = { left: ChevronLeft, right: ChevronRight, down: ChevronDown, up: ChevronUp }
const navigationButton = cn(
  buttonVariants({ variant: 'outline-solid' }),
  'absolute top-0 z-10 h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100'
)

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        months: 'relative flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
        month: 'flex flex-col gap-4',
        month_caption: 'flex justify-center pt-1 relative items-center',
        caption_label: 'text-sm font-medium',
        nav: 'flex items-center',
        button_previous: cn(navigationButton, 'left-1'),
        button_next: cn(navigationButton, 'right-1'),
        month_grid: 'w-full border-collapse space-y-1',
        weekdays: 'flex',
        weekday: 'text-muted-foreground rounded-md w-8 font-normal text-[0.8rem]',
        week: 'flex w-full mt-2',
        day: cn(
          'relative h-8 w-8 p-0 text-center text-sm focus-within:z-20',
          props.mode === 'range'
            ? 'first:aria-selected:rounded-l-md last:aria-selected:rounded-r-md aria-selected:bg-accent'
            : 'aria-selected:rounded-md'
        ),
        day_button: cn(
          buttonVariants({ variant: 'ghost' }),
          'h-8 w-8 p-0 font-normal'
        ),
        range_start: 'rounded-l-md',
        range_end: 'rounded-r-md',
        selected: 'text-primary-foreground aria-selected:[&>button]:bg-primary aria-selected:[&>button]:text-primary-foreground aria-selected:[&>button:hover]:bg-primary aria-selected:[&>button:hover]:text-primary-foreground',
        today:
          '[&:not([aria-selected=true])>button]:bg-accent [&:not([aria-selected=true])>button]:text-accent-foreground',
        outside: 'text-muted-foreground aria-selected:[&>button]:bg-accent/50 aria-selected:[&>button]:text-muted-foreground',
        disabled: 'text-muted-foreground opacity-50',
        range_middle: 'aria-selected:[&>button]:bg-accent aria-selected:[&>button]:text-accent-foreground',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation = 'left', className }) => {
          const Icon = chevrons[orientation]
          return <Icon aria-hidden className={cn('h-4 w-4', className)} />
        },
      }}
      {...props}
    />
  )
}
Calendar.displayName = 'Calendar'

export { Calendar }