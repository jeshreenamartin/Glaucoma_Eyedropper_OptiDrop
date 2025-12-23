function DashboardPage({ user, onLogout }) {
    const [activeTab, setActiveTab] = useState('overview');
    const [messages, setMessages] = useState([
        { text: "Hello! I'm your OptiDrop assistant. How can I help you today?", sender: "bot" }
    ]);
    const [inputMessage, setInputMessage] = useState('');

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (inputMessage.trim() === '') return;

        // Add user message
        setMessages([...messages, { text: inputMessage, sender: "user" }]);
        
        // Simulate bot response
        setTimeout(() => {
            setMessages(prev => [...prev, { text: "I understand you're interested in our smart eye drop technology. Our system helps ensure precise dosing and reduces medication waste. Would you like to know more about how it works?", sender: "bot" }]);
        }, 1000);
        
        setInputMessage('');
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h2>Welcome, {user?.username}!</h2>
                <button className="btn btn-login" onClick={onLogout}>Logout</button>
            </div>

            <div className="dashboard-nav">
                <a href="#" className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>Overview</a>
                <a href="#" className={activeTab === 'usage' ? 'active' : ''} onClick={() => setActiveTab('usage')}>Usage Analytics</a>
                <a href="#" className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}>Device Settings</a>
                <a href="#" className={activeTab === 'support' ? 'active' : ''} onClick={() => setActiveTab('support')}>Support</a>
            </div>

            <div className="dashboard-content">
                <div className="dashboard-card">
                    <h3>Medication Usage</h3>
                    <p>Your medication adherence: <strong>92%</strong></p>
                    <p>Last application: <strong>Today, 8:30 AM</strong></p>
                    <p>Next scheduled: <strong>Tomorrow, 8:30 AM</strong></p>
                </div>
                <div className="dashboard-card">
                    <h3>Device Status</h3>
                    <p>Battery level: <strong>85%</strong></p>
                    <p>Connected: <strong>Yes</strong></p>
                    <p>Medication level: <strong>60%</strong></p>
                </div>
                <div className="dashboard-card">
                    <h3>Recent Alerts</h3>
                    <p>No recent alerts</p>
                    <p>Your device is functioning normally</p>
                </div>
                <div className="dashboard-card">
                    <h3>Monthly Report</h3>
                    <p>Medication saved: <strong>22%</strong></p>
                    <p>Estimated annual savings: <strong>$245</strong></p>
                </div>
            </div>

            <div className="chatbot-container">
                <div className="chatbot-header">
                    <i className="fas fa-robot" style={{fontSize: '30px', color: '#0c4a8c'}}></i>
                    <h3>OptiDrop Assistant</h3>
                </div>
                <div className="chatbot-messages">
                    {messages.map((msg, index) => (
                        <div key={index} className={`message ${msg.sender}`}>
                            {msg.text}
                        </div>
                    ))}
                </div>
                <form onSubmit={handleSendMessage} className="chatbot-input">
                    <input 
                        type="text" 
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        placeholder="Type your message here..." 
                    />
                    <button type="submit">Send</button>
                </form>
            </div>
        </div>
    );
}

export default DashboardPage