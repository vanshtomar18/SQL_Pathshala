import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchAssignments } from '../../services/api';
import './Assignments.scss';

function Assignments() {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        loadAssignments();
    }, []);

    const loadAssignments = async () => {
        try {
            setLoading(true);
            const res = await fetchAssignments();
            setAssignments(res.data.data);
        } catch (err) {
            setError('Failed to load assignments. Make sure the server is running.');
        } finally {
            setLoading(false);
        }
    };

    const filteredAssignments =
        filter === 'All'
            ? assignments
            : assignments.filter((a) => a.difficulty === filter);

    const getDifficultyClass = (difficulty) => {
        return `assignments__badge assignments__badge--${difficulty.toLowerCase()}`;
    };

    if (loading) {
        return (
            <div className="assignments__loading container">
                <div className="assignments__spinner"></div>
                <p>Loading assignments...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="assignments__error container">
                <div className="assignments__error-icon">⚠️</div>
                <p>{error}</p>
                <button className="assignments__retry-btn" onClick={loadAssignments}>
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="assignments container">
            <div className="assignments__header">
                <div>
                    <h1 className="assignments__title">SQL Assignments</h1>
                    <p className="assignments__subtitle">
                        Choose a challenge and start practicing your SQL skills
                    </p>
                </div>

                <div className="assignments__filters">
                    {['All', 'Easy', 'Medium', 'Hard'].map((level) => (
                        <button
                            key={level}
                            className={`assignments__filter ${filter === level ? 'assignments__filter--active' : ''}`}
                            onClick={() => setFilter(level)}
                        >
                            {level}
                        </button>
                    ))}
                </div>
            </div>

            <div className="assignments__grid">
                {filteredAssignments.map((assignment) => (
                    <Link
                        to={`/attempt/${assignment.id}`}
                        key={assignment.id}
                        className="assignments__card"
                    >
                        <div className="assignments__card-header">
                            <span className="assignments__card-id">#{assignment.id}</span>
                            <span className={getDifficultyClass(assignment.difficulty)}>
                                {assignment.difficulty}
                            </span>
                        </div>

                        <h3 className="assignments__card-title">{assignment.title}</h3>
                        <p className="assignments__card-desc">{assignment.description}</p>

                        <div className="assignments__card-footer">
                            <div className="assignments__card-tables">
                                {assignment.tables_used.map((table) => (
                                    <span key={table} className="assignments__card-table">
                                        {table}
                                    </span>
                                ))}
                            </div>
                            <span className="assignments__card-arrow">→</span>
                        </div>
                    </Link>
                ))}
            </div>

            {filteredAssignments.length === 0 && (
                <div className="assignments__empty">
                    <p>No assignments found for this filter.</p>
                </div>
            )}
        </div>
    );
}

export default Assignments;
