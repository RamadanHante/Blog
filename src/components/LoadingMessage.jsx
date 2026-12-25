function LoadingMessage() {
  return (
    <div className="state-message" role="status">
      <span className="loader"></span>
      <h2>Loading stories...</h2>
      <p>Please wait while we get the latest posts.</p>
    </div>
  );
}
export default LoadingMessage;
