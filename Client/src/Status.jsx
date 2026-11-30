// Shows a spinner while loading, or an error with a retry button
function Status({ loading, error, onRetry }) {
  if (loading) {
    return (
      <div className="status">
        <span className="spinner" />
        <p>Loading products...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="status">
        <p>{error}</p>
        <button className="fx-btn" onClick={onRetry}>TRY AGAIN</button>
      </div>
    )
  }

  return null
}

export default Status
