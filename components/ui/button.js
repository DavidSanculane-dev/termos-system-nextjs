
export default function Button({ children, className = '', ...props }){
  return (
    <button className={`inline-flex items-center justify-center rounded-md bg-black text-white px-4 py-2 text-sm font-medium hover:opacity-90 disabled:opacity-50 ${className}`} {...props}>
      {children}
    </button>
  )
}
