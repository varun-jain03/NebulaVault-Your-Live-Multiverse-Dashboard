export default function Pagination({ page, setPage }) {
  return (
    <div className="pagination">
      <button className="paginationBTN" disabled={page === 1} onClick={() => setPage(page - 1)}>
        Prev
      </button>
      <span className="pagination-span"> Page {page} </span>
      <button className="paginationBTN" onClick={() => setPage(page + 1)}>Next</button>
    </div>
  );
}
