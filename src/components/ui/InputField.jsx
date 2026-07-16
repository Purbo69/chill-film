function InputField({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  rightElement,
  error,
  ...props
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm text-white"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`
            h-11 w-full rounded-full border
            bg-transparent px-4 text-sm text-white
            outline-none placeholder:text-[#929292]
            ${rightElement ? "pr-12" : "pr-4"}
            ${
              error
                ? "border-red-500 focus:border-red-400"
                : "border-[#3d4142] focus:border-[#c1c2c4]"
            }
          `}
          {...props}
        />

        {rightElement && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2">
            {rightElement}
          </div>
        )}
      </div>

      {error && (
        <p className="mt-1 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default InputField;