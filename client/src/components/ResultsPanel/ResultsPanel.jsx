import './ResultsPanel.scss';

function ResultsPanel({ results, error, isExecuting }) {
    if (isExecuting) {
        return (
            <div className="results-panel">
                <div className="results-panel__header">
                    <span className="results-panel__header-icon">📋</span>
                    <span className="results-panel__header-title">Results</span>
                </div>
                <div className="results-panel__loading">
                    <div className="results-panel__spinner"></div>
                    <p>Executing query...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="results-panel">
                <div className="results-panel__header results-panel__header--error">
                    <span className="results-panel__header-icon">❌</span>
                    <span className="results-panel__header-title">Error</span>
                </div>
                <div className="results-panel__error">
                    <pre className="results-panel__error-msg">{error}</pre>
                </div>
            </div>
        );
    }

    if (!results) {
        return (
            <div className="results-panel">
                <div className="results-panel__header">
                    <span className="results-panel__header-icon">📋</span>
                    <span className="results-panel__header-title">Results</span>
                </div>
                <div className="results-panel__empty">
                    <div className="results-panel__empty-icon">⚡</div>
                    <p>Execute a query to see results here</p>
                </div>
            </div>
        );
    }

    return (
        <div className="results-panel">
            <div className="results-panel__header results-panel__header--success">
                <div className="results-panel__header-left">
                    <span className="results-panel__header-icon">✅</span>
                    <span className="results-panel__header-title">Results</span>
                </div>
                <div className="results-panel__meta">
                    <span className="results-panel__meta-item">
                        {results.rowCount} row{results.rowCount !== 1 ? 's' : ''}
                    </span>
                    <span className="results-panel__meta-item">
                        {results.executionTime}
                    </span>
                </div>
            </div>

            {results.rows.length > 0 ? (
                <div className="results-panel__table-wrapper">
                    <table className="results-panel__table">
                        <thead>
                            <tr>
                                {results.columns.map((col) => (
                                    <th key={col}>{col}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {results.rows.map((row, rowIndex) => (
                                <tr key={rowIndex}>
                                    {results.columns.map((col) => (
                                        <td key={col}>
                                            {row[col] === null ? (
                                                <span className="results-panel__null">NULL</span>
                                            ) : (
                                                String(row[col])
                                            )}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="results-panel__empty">
                    <p>Query executed successfully. No rows returned.</p>
                </div>
            )}
        </div>
    );
}

export default ResultsPanel;
