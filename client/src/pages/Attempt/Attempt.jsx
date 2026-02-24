import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchAssignment, executeQuery } from '../../services/api';
import QuestionPanel from '../../components/QuestionPanel/QuestionPanel';
import SampleDataViewer from '../../components/SampleDataViewer/SampleDataViewer';
import SQLEditor from '../../components/SQLEditor/SQLEditor';
import ResultsPanel from '../../components/ResultsPanel/ResultsPanel';
import HintPanel from '../../components/HintPanel/HintPanel';
import './Attempt.scss';

function Attempt() {
    const { id } = useParams();
    const [assignment, setAssignment] = useState(null);
    const [tables, setTables] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [query, setQuery] = useState('-- Write your SQL query here\nSELECT ');
    const [isExecuting, setIsExecuting] = useState(false);
    const [results, setResults] = useState(null);
    const [queryError, setQueryError] = useState(null);

    const [activePanel, setActivePanel] = useState('editor');

    useEffect(() => {
        loadAssignment();
    }, [id]);

    const loadAssignment = async () => {
        try {
            setLoading(true);
            const res = await fetchAssignment(id);
            setAssignment(res.data.data.assignment);
            setTables(res.data.data.tables);
        } catch (err) {
            setError('Failed to load assignment.');
        } finally {
            setLoading(false);
        }
    };

    const handleExecute = async () => {
        if (!query.trim()) return;

        try {
            setIsExecuting(true);
            setQueryError(null);
            setResults(null);

            const res = await executeQuery(query, id);
            setResults(res.data.data);
        } catch (err) {
            setQueryError(
                err.response?.data?.error || 'Failed to execute query. Check your syntax.'
            );
        } finally {
            setIsExecuting(false);
        }
    };

    if (loading) {
        return (
            <div className="attempt__loading container">
                <div className="attempt__spinner"></div>
                <p>Loading assignment...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="attempt__error container">
                <p>{error}</p>
                <Link to="/assignments" className="attempt__back-btn">
                    ← Back to Assignments
                </Link>
            </div>
        );
    }

    return (
        <div className="attempt">
            <div className="attempt__top-bar container">
                <Link to="/assignments" className="attempt__back-link">
                    ← Back
                </Link>
                <h2 className="attempt__top-title">{assignment?.title}</h2>
            </div>

            <div className="attempt__mobile-tabs container">
                {[
                    { key: 'question', label: '📋 Question' },
                    { key: 'data', label: '📊 Data' },
                    { key: 'editor', label: '✍️ Editor' },
                    { key: 'hint', label: '💡 Hint' },
                ].map((tab) => (
                    <button
                        key={tab.key}
                        className={`attempt__mobile-tab ${activePanel === tab.key ? 'attempt__mobile-tab--active' : ''}`}
                        onClick={() => setActivePanel(tab.key)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="attempt__workspace container">
                <div className={`attempt__left ${activePanel === 'question' || activePanel === 'data' || activePanel === 'hint' ? 'attempt__left--visible' : ''}`}>
                    <div className={`attempt__panel-mobile ${activePanel === 'question' ? 'attempt__panel-mobile--visible' : ''}`}>
                        <QuestionPanel assignment={assignment} />
                    </div>

                    <div className={`attempt__panel-mobile ${activePanel === 'data' ? 'attempt__panel-mobile--visible' : ''}`}>
                        <SampleDataViewer tables={tables} />
                    </div>

                    <div className={`attempt__panel-mobile ${activePanel === 'hint' ? 'attempt__panel-mobile--visible' : ''}`}>
                        <HintPanel
                            question={assignment?.description}
                            userQuery={query}
                            tableSchemas={tables}
                            errorMessage={queryError}
                        />
                    </div>
                </div>

                <div className={`attempt__right ${activePanel === 'editor' ? 'attempt__right--visible' : ''}`}>
                    <SQLEditor
                        value={query}
                        onChange={(val) => setQuery(val || '')}
                        onExecute={handleExecute}
                        isExecuting={isExecuting}
                    />

                    <ResultsPanel
                        results={results}
                        error={queryError}
                        isExecuting={isExecuting}
                    />
                </div>
            </div>
        </div>
    );
}

export default Attempt;
