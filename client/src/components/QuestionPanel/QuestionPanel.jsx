import './QuestionPanel.scss';

function QuestionPanel({ assignment }) {
    if (!assignment) return null;

    const getDifficultyClass = (diff) =>
        `question-panel__badge question-panel__badge--${diff.toLowerCase()}`;

    return (
        <div className="question-panel">
            <div className="question-panel__header">
                <span className="question-panel__id">#{assignment.id}</span>
                <span className={getDifficultyClass(assignment.difficulty)}>
                    {assignment.difficulty}
                </span>
            </div>

            <h2 className="question-panel__title">{assignment.title}</h2>

            <div className="question-panel__body">
                <p className="question-panel__description">{assignment.description}</p>
            </div>

            {assignment.tables_used && (
                <div className="question-panel__tables">
                    <span className="question-panel__tables-label">Tables:</span>
                    {assignment.tables_used.map((table) => (
                        <span key={table} className="question-panel__table-tag">
                            {table}
                        </span>
                    ))}
                </div>
            )}
        </div>
    );
}

export default QuestionPanel;
