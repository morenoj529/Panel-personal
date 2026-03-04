interface DateSelectorProps {
  value: string
  onChange: (value: string) => void
  min?: string
  className?: string
}

export function DateSelector({
  value,
  onChange,
  min,
  className = '',
}: DateSelectorProps) {
  return (
    <input
      type="date"
      value={value}
      min={min}
      onChange={(e) => onChange(e.target.value)}
      className={className}
    />
  )
}
