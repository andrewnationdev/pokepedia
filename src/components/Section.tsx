// @ts-nocheck
export default function Section({ title, children }) {
    return (
        <div className="p-6 border-t border-slate-700">
            <h3 className="text-sm uppercase tracking-wide text-slate-400 mb-3">
                {title}
            </h3>
            {children}
        </div>
    );
}