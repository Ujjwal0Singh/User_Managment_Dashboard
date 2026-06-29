import UserRow from './UserRow.jsx';

const COLUMNS = [
  { field: 'id', label: 'ID', sortable: false },
  { field: 'firstName', label: 'First Name', sortable: true },
  { field: 'lastName', label: 'Last Name', sortable: true },
  { field: 'email', label: 'Email', sortable: true },
  { field: 'department', label: 'Department', sortable: true },
  { field: 'actions', label: 'Actions', sortable: false },
];

export default function UserTable({ users, sortField, sortOrder, onSort, onEdit, onDelete }) {
  return (
    <div className="table-wrap">
      <table className="user-table">
        <thead>
          <tr>
            {COLUMNS.map((col) => (
              <th
                key={col.field}
                className={col.sortable ? 'th--sortable' : ''}
                onClick={() => col.sortable && onSort(col.field)}
              >
                {col.label}
                {col.sortable && sortField === col.field && (
                  <span className="sort-arrow">{sortOrder === 'asc' ? ' ▲' : ' ▼'}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={COLUMNS.length} className="empty-state">
                No users match your search or filters.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <UserRow key={user.id} user={user} onEdit={onEdit} onDelete={onDelete} />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
