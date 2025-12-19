import React from 'react';
import { AlertTriangle } from 'lucide-react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary caught an error:', error, errorInfo);
        this.setState({
            error,
            errorInfo
        });
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center p-4">
                    <div className="max-w-md w-full bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6">
                        <div className="flex items-center gap-3 mb-4">
                            <AlertTriangle className="text-red-600 dark:text-red-400" size={32} />
                            <h1 className="text-xl font-bold text-red-900 dark:text-red-100">
                                Something went wrong
                            </h1>
                        </div>
                        <p className="text-red-700 dark:text-red-300 mb-4">
                            {this.state.error && this.state.error.toString()}
                        </p>
                        <details className="mb-4">
                            <summary className="cursor-pointer text-red-600 dark:text-red-400 font-medium">
                                Error Details
                            </summary>
                            <pre className="mt-2 text-xs bg-red-100 dark:bg-red-950 p-3 rounded overflow-auto max-h-60 text-red-900 dark:text-red-200">
                                {this.state.errorInfo && this.state.errorInfo.componentStack}
                            </pre>
                        </details>
                        <button
                            onClick={() => window.location.reload()}
                            className="w-full px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-colors"
                        >
                            Reload Page
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
