import Editor from '@monaco-editor/react';
import './SQLEditor.scss';

function SQLEditor({ value, onChange, onExecute, isExecuting }) {
    const handleEditorMount = (editor, monaco) => {
        editor.addAction({
            id: 'execute-query',
            label: 'Execute Query',
            keybindings: [monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter],
            run: () => {
                onExecute && onExecute();
            },
        });
    };

    return (
        <div className="sql-editor">
            <div className="sql-editor__header">
                <div className="sql-editor__header-left">
                    <span className="sql-editor__header-icon">✍️</span>
                    <span className="sql-editor__header-title">SQL Editor</span>
                </div>
                <div className="sql-editor__header-right">
                    <span className="sql-editor__shortcut">Ctrl + Enter to run</span>
                    <button
                        className="sql-editor__run-btn"
                        onClick={onExecute}
                        disabled={isExecuting}
                    >
                        {isExecuting ? (
                            <>
                                <span className="sql-editor__run-spinner"></span>
                                Running...
                            </>
                        ) : (
                            <>
                                <span className="sql-editor__run-icon">▶</span>
                                Execute
                            </>
                        )}
                    </button>
                </div>
            </div>

            <div className="sql-editor__body">
                <Editor
                    height="250px"
                    defaultLanguage="sql"
                    value={value}
                    onChange={onChange}
                    onMount={handleEditorMount}
                    theme="vs-dark"
                    options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        fontFamily: "'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace",
                        lineNumbers: 'on',
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        tabSize: 2,
                        wordWrap: 'on',
                        padding: { top: 12, bottom: 12 },
                        renderLineHighlight: 'line',
                        scrollbar: {
                            verticalScrollbarSize: 6,
                            horizontalScrollbarSize: 6,
                        },
                        suggestOnTriggerCharacters: true,
                    }}
                />
            </div>
        </div>
    );
}

export default SQLEditor;
