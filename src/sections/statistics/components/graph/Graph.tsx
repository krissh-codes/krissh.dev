import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

export default function Graph({ data }: { data: { contributions: number }[] }) {
    return (
        <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={data} margin={{ top: 10, right: 6, left: 6, bottom: 0 }}>
                <defs>
                    <linearGradient id="contributions" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--primary-main)" stopOpacity={0.35} />
                        <stop offset="100%" stopColor="var(--primary-main)" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <XAxis dataKey="name" hide={true} />
                <Tooltip
                    contentStyle={{
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--bg-2)',
                        color: 'var(--fg-1)',
                        fontFamily: 'var(--font-mono)',
                        border: '1px solid var(--border-strong)',
                        boxShadow: 'var(--shadow-tile)',
                        textTransform: 'capitalize'
                    }}
                    labelStyle={{ color: 'var(--fg-2)', fontSize: 'var(--text-size-xs)', marginBottom: '0.25rem' }}
                    itemStyle={{ color: 'var(--primary-main)', fontSize: 'var(--text-size-sm)', fontWeight: 600 }}
                />
                <Area type="monotone" dataKey="contributions" stroke="var(--primary-main)" strokeWidth={2.5} fillOpacity={1} fill="url(#contributions)" />
            </AreaChart>
        </ResponsiveContainer>
    );
}
