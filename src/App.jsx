import { useState, useMemo } from 'react';
import Header from './components/Header.jsx';
import SearchBar from './components/SearchBar.jsx';
import FilterPopup from './components/FilterPopup.jsx';
import UserTable from './components/UserTable.jsx';
import Pagination from './components/Pagination.jsx';
import UserForm from './components/UserForm.jsx';
import ConfirmDelete from './components/ConfirmDelete.jsx';
import useUsers from './hooks/useUsers.js';
import { DEFAULT_PAGE_SIZE } from './utils/constants';

const EMPTY_FILTERS = { firstName: '', lastName: '', email: '', department: '' };

export default function App() {
  const { users, loading, error, setError, addUser, editUser, removeUser } = useUsers();

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const [sortField, setSortField] = useState('firstName');
  const [sortOrder, setSortOrder] = useState('asc');

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const [formState, setFormState] = useState({ isOpen: false, mode: 'add', user: null });
  const [deleteTarget, setDeleteTarget] = useState(null);

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const visibleUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    let result = users.filter((user) => {
      const matchesSearch =
        !query ||
        user.firstName.toLowerCase().includes(query) ||
        user.lastName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query);

      const matchesFilters =
        (!filters.firstName ||
          user.firstName.toLowerCase().includes(filters.firstName.toLowerCase())) &&
        (!filters.lastName ||
          user.lastName.toLowerCase().includes(filters.lastName.toLowerCase())) &&
        (!filters.email || user.email.toLowerCase().includes(filters.email.toLowerCase())) &&
        (!filters.department || user.department === filters.department);

      return matchesSearch && matchesFilters;
    });

    result = [...result].sort((a, b) => {
      const valueA = String(a[sortField]).toLowerCase();
      const valueB = String(b[sortField]).toLowerCase();
      return sortOrder === 'asc' ? valueA.localeCompare(valueB) : valueB.localeCompare(valueA);
    });

    return result;
  }, [users, searchQuery, filters, sortField, sortOrder]);

  const totalPages = Math.ceil(visibleUsers.length / pageSize) || 1;
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const pageUsers = visibleUsers.slice(startIndex, startIndex + pageSize);

  const openAddForm = () => setFormState({ isOpen: true, mode: 'add', user: null });
  const openEditForm = (user) => setFormState({ isOpen: true, mode: 'edit', user });
  const closeForm = () => setFormState({ isOpen: false, mode: 'add', user: null });

  const handleFormSubmit = async (formData) => {
    const result =
      formState.mode === 'edit'
        ? await editUser(formState.user.id, formData)
        : await addUser(formData);
    if (result.success) closeForm();
  };

  const handleConfirmDelete = async (id) => {
    await removeUser(id);
    setDeleteTarget(null);
  };

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="app">
      <Header onAddUser={openAddForm} userCount={users.length} />

      <main className="app__main">
        <div className="toolbar">
          <SearchBar value={searchQuery} onChange={handleSearchChange} />
          <button className="btn btn--ghost" onClick={() => setIsFilterOpen(true)}>
            Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </button>
        </div>

        {error && (
          <div className="alert alert--error">
            <span>{error}</span>
            <button className="icon-btn" onClick={() => setError(null)} aria-label="Dismiss error">
              ×
            </button>
          </div>
        )}

        {loading ? (
          <div className="loading-state">Loading users…</div>
        ) : (
          <>
            <UserTable
              users={pageUsers}
              sortField={sortField}
              sortOrder={sortOrder}
              onSort={handleSort}
              onEdit={openEditForm}
              onDelete={setDeleteTarget}
            />

            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              pageSize={pageSize}
              totalItems={visibleUsers.length}
              onPageChange={setCurrentPage}
              onPageSizeChange={(size) => {
                setPageSize(size);
                setCurrentPage(1);
              }}
            />
          </>
        )}
      </main>

      <FilterPopup
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        onApply={handleApplyFilters}
      />

      <UserForm
        isOpen={formState.isOpen}
        mode={formState.mode}
        initialUser={formState.user}
        onClose={closeForm}
        onSubmit={handleFormSubmit}
      />

      <ConfirmDelete
        isOpen={Boolean(deleteTarget)}
        user={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
