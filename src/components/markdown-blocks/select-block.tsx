type Option = {
    label: string
    value: string
  }
  
  type SelectBlockProps = {
    label?: string
    name?: string
    options: Option[]
    onChange?: (value: string) => void
  }
  
  const SelectBlock = ({ label, options, onChange }: SelectBlockProps) => {
    return (
      <div className="my-3">
        {label && (
          <div className="mb-2.5 text-sm font-medium text-slate-700">
            {label}
          </div>
        )}
        <div className="relative">
          <select
            onChange={(e) => onChange?.(e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-700 
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                       transition-all duration-200 cursor-pointer
                       hover:border-blue-400 hover:shadow-sm
                       appearance-none
                       pr-10
                       shadow-sm"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23666' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 12px center',
              backgroundSize: '12px 12px'
            }}
          >
            <option value="">请选择</option>
            {options.map(opt => (
              <option key={opt.value} value={opt.label}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    )
  }
  
  export default SelectBlock