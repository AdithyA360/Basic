import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [phoneno, setPhoneno] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const API_URL = 'http://localhost:5000';

  // Fetch all users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_URL}/users`);
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
      setMessage('Error fetching users');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !phoneno) {
      setMessage('Please fill in all fields');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await fetch(`${API_URL}/add-user`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, phoneno }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('User added successfully!');
        setName('');
        setPhoneno('');
        fetchUsers(); // Refresh the user list
      } else {
        setMessage(data.error || 'Error adding user');
      }
    } catch (error) {
      console.error('Error adding user:', error);
      setMessage('Error adding user. Please check if the server is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1>User Management</h1>

        {/* Add User Form */}
        <div className="form-card">
          <h2>Add New User</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phoneno">Phone Number</label>
              <input
                type="text"
                id="phoneno"
                value={phoneno}
                onChange={(e) => setPhoneno(e.target.value)}
                placeholder="Enter phone number"
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? 'Adding...' : 'Add User'}
            </button>
          </form>

          {message && (
            <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
              {message}
            </div>
          )}
        </div>

        {/* Users List */}
        <div className="users-card">
          <h2>Users List</h2>
          {users.length === 0 ? (
            <p className="no-users">No users found</p>
          ) : (
            <div className="users-table">
              <div className="table-header">
                <div>ID</div>
                <div>Name</div>
                <div>Phone Number</div>
              </div>
              {users.map((user) => (
                <div key={user.id} className="table-row">
                  <div>{user.id}</div>
                  <div>{user.name}</div>
                  <div>{user.phoneno}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
