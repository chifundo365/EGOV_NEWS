export function GrowingSpinner() {
  return (
    <div className="d-flex justify-content-center my-5">
      <div className="spinner-grow text-secondary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}
