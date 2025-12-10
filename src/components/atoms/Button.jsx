// src/components/atoms/Button.jsx
export default function Button({ children, onClick, className = "" }) {
return (
<button
onClick={onClick}
className={`px-5 py-2 rounded-xl bg-primary text-dark font-semibold shadow-soft transition-all duration-300 hover:bg-secondary hover:text-white ${className}`}
>
{children}
</button>
);
}