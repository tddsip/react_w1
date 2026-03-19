import './App.css';

function WelcomeMessage({ children }) {
  return (
    <div className="welcome-message">
      <div className="welcome-content">
        {children}
      </div>
    </div>
  );
}

export { WelcomeMessage };