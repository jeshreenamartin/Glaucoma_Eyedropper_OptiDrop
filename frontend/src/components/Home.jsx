function HomePage({ navigateTo, isLoggedIn }) {
    return (
        <div>
            <div className="hero">
                <h1>Revolutionizing Glaucoma Treatment with Smart Eye Drop Technology</h1>
                <p>Precision dosing, reduced waste, and improved patient comfort</p>
                {!isLoggedIn && (
                    <button className="btn btn-primary" onClick={() => navigateTo('register')}>
                        Get Started Today
                    </button>
                )}
            </div>

            <div className="features">
                <div className="feature-card">
                    <div className="feature-icon">
                        <i className="fas fa-syringe"></i>
                    </div>
                    <h3>Precision Dosing</h3>
                    <p>Our smart applicator delivers exact medication amounts every time</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">
                        <i className="fas fa-piggy-bank"></i>
                    </div>
                    <h3>Reduce Waste</h3>
                    <p>Save up to 30% on medication costs with optimized delivery</p>
                </div>
                <div className="feature-card">
                    <div className="feature-icon">
                        <i className="fas fa-user-md"></i>
                    </div>
                    <h3>Better Outcomes</h3>
                    <p>Improved adherence leads to more effective treatment</p>
                </div>
            </div>

            <div className="problem-section">
                <h2>The Problem with Current Eye Drop Applicators</h2>
                <div className="problem-content">
                    <div className="problem-text">
                        <h3>Challenges in Glaucoma Treatment</h3>
                        <ul className="problem-list">
                            <li>Medication wastage due to imprecise application</li>
                            <li>Inaccurate dosing leading to ineffective treatment</li>
                            <li>Patient discomfort and difficulty self-administering</li>
                            <li>High overall treatment costs</li>
                            <li>Poor adherence to treatment regimens</li>
                        </ul>
                    </div>
                    <div className="problem-image">
                        <img src="https://images.unsplash.com/photo-1585435557343-3b092031d5b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" alt="Problem illustration" />
                    </div>
                </div>
            </div>

            <div className="solution-section">
                <h2>Our Innovative Solution</h2>
                <p>OptiDrop's smart delivery system uses precision technology to optimize medication efficiency, improve patient adherence, and reduce treatment costs.</p>
                <div className="solution-image">
                    <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="OptiDrop solution" />
                </div>
            </div>
        </div>
    );
}

export default HomePage