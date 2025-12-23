function EyeDropPage({ user }) {
    return (
        <div className="video-container">
            <h2>Smart Eye Drop Application</h2>
            <p>Position your eye in front of the camera and move the dropper to the target</p>
            <img src="/video_feed" className="video-feed" alt="Video feed" />
            <div style={{marginTop: '20px'}}>
                <button className="btn btn-primary">Start Application</button>
            </div>
        </div>
    );
}

export default EyeDropPage