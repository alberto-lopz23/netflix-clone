export  default function Metric ({ title, value }) {

    return (
        <div className="bg-white dark:bg-slate-800 p-4 rounded-xl">
            <p className="text-sm opacity-70">{title}</p>
            <h2 className="text-2xl font-bold">{value}</h2>
        </div>
    );
}