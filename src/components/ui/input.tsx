type InputProps = {
  id: string
  name: string
  label: string
  type?: string
  placeholder?: string
  autoComplete?: string
}

export function Input({
  id,
  name,
  label,
  type = "text",
  placeholder,
  autoComplete,
}: InputProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        {label}
      </label>

      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none transition focus:border-gray-950"
      />
    </div>
  )
}
