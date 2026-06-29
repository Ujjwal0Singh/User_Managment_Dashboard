export default function Header({ onAddUser, userCount }) {
  return (
    <header className="header">
      <div className="header__title">
        <h1>User Management</h1>
        <span className="header__count">{userCount} people</span>
      </div>
      <button className="btn btn--primary" onClick={onAddUser}>
        + Add user
      </button>
    </header>
  );
}
