export default function UserRow({ user, onEdit, onDelete }) {
  return (
    <tr>
      <td className="cell--mono">{user.id}</td>
      <td>{user.firstName}</td>
      <td>{user.lastName}</td>
      <td className="cell--mono">{user.email}</td>
      <td>
        <span className="badge">{user.department}</span>
      </td>
      <td className="cell--actions">
        <button className="btn btn--small" onClick={() => onEdit(user)}>
          Edit
        </button>
        <button className="btn btn--small btn--danger" onClick={() => onDelete(user)}>
          Delete
        </button>
      </td>
    </tr>
  );
}
