import { useState } from 'react';
import './SampleDataViewer.scss';

function SampleDataViewer({ tables }) {
    const [activeTable, setActiveTable] = useState(0);

    if (!tables || tables.length === 0) {
        return (
            <div className="sample-data">
                <p className="sample-data__empty">No sample data available</p>
            </div>
        );
    }

    const currentTable = tables[activeTable];

    return (
        <div className="sample-data">
            <div className="sample-data__header">
                <h3 className="sample-data__title">📊 Sample Data</h3>
                <div className="sample-data__tabs">
                    {tables.map((table, index) => (
                        <button
                            key={table.tableName}
                            className={`sample-data__tab ${index === activeTable ? 'sample-data__tab--active' : ''}`}
                            onClick={() => setActiveTable(index)}
                        >
                            {table.tableName}
                        </button>
                    ))}
                </div>
            </div>

            <div className="sample-data__schema">
                <div className="sample-data__schema-title">Schema</div>
                <div className="sample-data__schema-list">
                    {currentTable.schema.map((col) => (
                        <span key={col.column_name} className="sample-data__schema-col">
                            <span className="sample-data__schema-name">{col.column_name}</span>
                            <span className="sample-data__schema-type">{col.data_type}</span>
                        </span>
                    ))}
                </div>
            </div>

            <div className="sample-data__table-wrapper">
                <table className="sample-data__table">
                    <thead>
                        <tr>
                            {currentTable.columns.map((col) => (
                                <th key={col}>{col}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {currentTable.sampleData.map((row, rowIndex) => (
                            <tr key={rowIndex}>
                                {currentTable.columns.map((col) => (
                                    <td key={col}>
                                        {row[col] === null ? (
                                            <span className="sample-data__null">NULL</span>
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
        </div>
    );
}

export default SampleDataViewer;
