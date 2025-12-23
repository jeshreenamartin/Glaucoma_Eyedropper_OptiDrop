function Footer() {
    return (
        <footer>
            <div className="logo" style={{justifyContent: 'center', marginBottom: '20px'}}>
                <i className="fas fa-tint" style={{fontSize: '30px', color: 'white'}}></i>
                <div className="logo-text">OptiDrop</div>
            </div>
            <p>Revolutionizing glaucoma treatment through innovative technology</p>
            
            <div className="footer-links">
                <a href="#">About Us</a>
                <a href="#">Technology</a>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Contact</a>
            </div>
            
            <div className="social-icons">
                <a href="#"><i className="fab fa-facebook"></i></a>
                <a href="#"><i className="fab fa-twitter"></i></a>
                <a href="#"><i className="fab fa-instagram"></i></a>
                <a href="#"><i className="fab fa-linkedin"></i></a>
            </div>
            
            <p>&copy; 2023 OptiDrop. All rights reserved.</p>
        </footer>
    );
}

export default Footer