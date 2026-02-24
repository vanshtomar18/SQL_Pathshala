import { useState } from 'react';
import { getHint } from '../../services/api';
import './HintPanel.scss';

function HintPanel({ question, userQuery, tableSchemas, errorMessage }) {
    const [hint, setHint] = useState(null);
    const [loading, setLoading] = useState(false);
    const [hintError, setHintError] = useState(null);
    const [hintCount, setHintCount] = useState(0);

    const handleGetHint = async () => {
        try {
            setLoading(true);
            setHintError(null);

            const schemaStr = tableSchemas
                ? tableSchemas
                    .map(
                        (t) =>
                            `Table: ${t.tableName}\nColumns: ${t.schema
                                .map((c) => `${c.column_name} (${c.data_type})`)
                                .join(', ')}`
                    )
                    .join('\n\n')
                : '';

            const res = await getHint({
                question,
                userQuery: userQuery || '',
                tableSchemas: schemaStr,
                errorMessage: errorMessage || '',
            });

            setHint(res.data.data.hint);
            setHintCount((c) => c + 1);
        } catch (err) {
            setHintError(
                err.response?.data?.error || 'Failed to get hint. Please try again.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="hint-panel">
            <div className="hint-panel__header">
                <div className="hint-panel__header-left">
                    <span className="hint-panel__header-icon">💡</span>
                    <span className="hint-panel__header-title">AI Hint</span>
                </div>
                {hintCount > 0 && (
                    <span className="hint-panel__count">
                        {hintCount} hint{hintCount > 1 ? 's' : ''} used
                    </span>
                )}
            </div>

            <div className="hint-panel__body">
                {hint && (
                    <div className="hint-panel__content">
                        <p className="hint-panel__text">{hint}</p>
                    </div>
                )}

                {hintError && (
                    <div className="hint-panel__error">
                        <p>{hintError}</p>
                    </div>
                )}

                {!hint && !hintError && !loading && (
                    <div className="hint-panel__intro">
                        <p>
                            Stuck on this problem? Click below to get a helpful hint.
                            We'll guide you in the right direction without giving away the
                            answer.
                        </p>
                    </div>
                )}

                <button
                    className="hint-panel__btn"
                    onClick={handleGetHint}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <span className="hint-panel__btn-spinner"></span>
                            Thinking...
                        </>
                    ) : hint ? (
                        '🔄 Get Another Hint'
                    ) : (
                        '💡 Get a Hint'
                    )}
                </button>
            </div>
        </div>
    );
}

export default HintPanel;
