// src/components/atoms/IconLink.jsx
export default function IconLink({ icon: Icon, href }) {
return (
<a
href={href}
target="_blank"
rel="noopener noreferrer"
className="p-3 rounded-full bg-soft shadow-soft hover:shadow-lg transition-all duration-300 hover:scale-105"
>
<Icon size={22} className="text-secondary" />
</a>
);
}