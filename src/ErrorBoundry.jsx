import { Component } from 'react';
import { Link } from '@tanstack/react-router';

class ErrorBoundry extends Component {
    state = { hasError: false }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    componentDidCatch(error, info) {
        console.error("ErrorBoundary caught an error", error, info);
    }
    render () {
        if (this.state.hasError) {
            return (
                <div className="error-boundary">
                    <h2>Something went wrong.</h2>
                    <p>Please try refreshing the page, or contact support if the problem persists.
                        <Link to="/">Click here to go home</Link>
                    </p>
                </div>
            )
        }
           return this.props.children; 
        }
}

export default ErrorBoundry; 