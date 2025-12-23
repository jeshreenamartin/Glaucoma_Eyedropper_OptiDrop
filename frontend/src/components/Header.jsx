function Header({ navigateTo, isLoggedIn, onLogout, currentPage }) {
    return (
        <header>
            <div className="logo" onClick={() => navigateTo('home')} style={{cursor: 'pointer'}}>
                <i className="fas fa-tint" style={{fontSize: '40px', color: 'white'}}></i>
                <div className="logo-text">OptiDrop</div>
            </div>
            <nav>
                <ul>
                    <li><a href="#" onClick={() => navigateTo('home')}>Home</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Technology</a></li>
                    <li><a href="#">Contact</a></li>
                    {isLoggedIn && (
                        <li><a href="#" onClick={() => navigateTo('eye-drop')}>Eye Drop App</a></li>
                    )}
                </ul>
            </nav>
            {isLoggedIn ? (
                <div className="auth-buttons">
                    <button className="btn btn-login" onClick={onLogout}>Logout</button>
                </div>
            ) : (
                <div className="auth-buttons">
                    <button className="btn btn-login" onClick={() => navigateTo('login')}>Login</button>
                    <button className="btn btn-register" onClick={() => navigateTo('register')}>Register</button>
                </div>
            )}
        </header>
    );
}

export default Header