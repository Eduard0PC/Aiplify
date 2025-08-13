'use client';

export default function ActionCard({ title, onClick, icon, className = "" }) {
    return (
        <div
            onClick={onClick}
            className={`cursor-pointer border rounded-lg p-6
        transition-all duration-300
        hover:shadow-lg hover:scale-[1.03]
        ${className}`}
        >
            <div className="flex items-center justify-center gap-3">
                {icon && <span className="text-current">{icon}</span>}
                <h2 className="text-xl font-semibold">{title}</h2>
            </div>
        </div>
    );
}
