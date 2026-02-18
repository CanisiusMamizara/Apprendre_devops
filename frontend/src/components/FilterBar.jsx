const FilterBar = ({ current, onChange, counts }) => {
    const filters = [
        { key: 'all', label: `Toutes (${counts.all})` },
        { key: 'active', label: `En cours (${counts.active})` },
        { key: 'completed', label: `Complétées (${counts.completed})` },
    ];

    return (
        <div className="filter-bar">
            {filters.map((f) => (
                <button
                    key={f.key}
                    id={`filter-${f.key}`}
                    className={`filter-btn ${current === f.key ? 'active' : ''}`}
                    onClick={() => onChange(f.key)}
                >
                    {f.label}
                </button>
            ))}
        </div>
    );
};

export default FilterBar;
