// @ts-nocheck
export default function Info({ label, value }) {
    return (
        <div className="bg-slate-700/50 rounded-xl p-3 text-center">
            <p className="text-xs uppercase tracking-wide text-slate-400">{label}</p>
            <p className="text-lg font-semibold text-white">{value}</p>
        </div>
    );
}