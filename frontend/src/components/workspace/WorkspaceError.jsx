import React from 'react';

const WorkspaceError = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-rose-500/5 border border-rose-500/20 rounded-2xl max-w-lg mx-auto my-8">
      <div className="w-14 h-14 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center text-2xl mb-4">
        ⚠️
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
        Unable to Load Workspaces
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
        {message || 'A network error occurred while connecting to ConnectMavai servers.'}
      </p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 font-medium text-sm transition-all shadow-md"
        >
          🔄 Retry Connection
        </button>
      )}
    </div>
  );
};

export default WorkspaceError;
