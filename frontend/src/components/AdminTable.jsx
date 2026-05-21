import Spinner from './Spinner'
import Skeleton from './Skeleton'

export default function AdminTable({
  columns,
  rows,
  loading,
  emptyMessage = 'No records found.',
  rowKey = (row) => row._id,
}) {
  if (loading) {
    return (
      <div className="admin-table-loading">
        <Spinner />
        <Skeleton rows={4} />
      </div>
    )
  }

  if (!rows?.length) {
    return <p className="empty-table">{emptyMessage}</p>
  }

  return (
    <div className="table-scroll">
      <table className="admin-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
