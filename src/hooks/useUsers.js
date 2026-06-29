import { useState, useEffect, useCallback } from 'react';
import * as userService from '../api/userService';
import { DEPARTMENTS } from '../utils/constants';
import { mapApiUser, toApiPayload, generateTempId } from '../utils/helpers';

export default function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = useCallback(() => {
    setLoading(true);
    setError(null);
    userService
      .getUsers()
      .then((response) => {
        const mapped = response.data.map((u) => mapApiUser(u, DEPARTMENTS));
        setUsers(mapped);
      })
      .catch(() => {
        setError('Could not load users. Check your connection and try again.');
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const addUser = async (formUser) => {
    try {
      const response = await userService.createUser(toApiPayload(formUser));
      // JSONPlaceholder always echoes id: 11 for POST; assign a unique
      // local id instead so multiple adds don't collide on screen.
      const newUser = {
        id: generateTempId(users),
        firstName: formUser.firstName,
        lastName: formUser.lastName,
        email: formUser.email,
        department: formUser.department,
      };
      setUsers((prev) => [newUser, ...prev]);
      return { success: true, data: response.data };
    } catch {
      setError('Could not create the user. Please try again.');
      return { success: false };
    }
  };

  const editUser = async (id, formUser) => {
    try {
      await userService.updateUser(id, toApiPayload(formUser));
      setUsers((prev) =>
        prev.map((u) => (u.id === id ? { ...u, ...formUser, id } : u))
      );
      return { success: true };
    } catch {
      setError('Could not update the user. Please try again.');
      return { success: false };
    }
  };

  const removeUser = async (id) => {
    try {
      await userService.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      return { success: true };
    } catch {
      setError('Could not delete the user. Please try again.');
      return { success: false };
    }
  };

  return { users, loading, error, setError, fetchUsers, addUser, editUser, removeUser };
}
