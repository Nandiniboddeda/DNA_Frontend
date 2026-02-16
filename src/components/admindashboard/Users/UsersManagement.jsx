import React, { useState } from 'react';
import { Eye, Edit, Trash2, Search } from 'lucide-react';
import './UsersManagement.css';

const UsersManagement = ({ onBack }) => {
    const [users] = useState([
        { id: '#001', name: 'John Smith', email: 'john.smith@email.com', status: 'Active', joined: '2024-01-15' },
        { id: '#002', name: 'Sarah Johnson', email: 'sarah.j@email.com', status: 'Active', joined: '2024-01-20' },
        { id: '#003', name: 'Michael Chen', email: 'michael.c@email.com', status: 'Inactive', joined: '2024-02-01' },
        { id: '#004', name: 'Emily Davis', email: 'emily.d@email.com', status: 'Active', joined: '2024-02-05' },
        { id: '#005', name: 'James Wilson', email: 'james.w@email.com', status: 'Active', joined: '2024-02-10' }
    ]);

    const [searchTerm, setSearchTerm] = useState('');
    const [filterField, setFilterField] = useState('all');

    const handleView = (userId) => {
        console.log('View user:', userId);
    };

    const handleEdit = (userId) => {
        console.log('Edit user:', userId);
    };

    const handleDelete = (userId) => {
        console.log('Delete user:', userId);
    };

    // Filter users based on search and filter
    const filteredUsers = users.filter(user => {
        const searchLower = searchTerm.toLowerCase();
        
        if (filterField === 'all') {
            return Object.values(user).some(value => 
                value.toString().toLowerCase().includes(searchLower)
            );
        } else {
            return user[filterField]?.toString().toLowerCase().includes(searchLower);
        }
    });

    return (
        <div className="dna-users-content">
            <div className="dna-page-header">
                <div className="dna-header-left">
                    {onBack && (
                        <button className="dna-back-btn" onClick={onBack}>
                            ← Back
                        </button>
                    )}
                    <h2>User Management</h2>
                </div>
                <div className="dna-header-right">
                    <div className="dna-search-container">
                        <select 
                            className="dna-filter-select"
                            value={filterField}
                            onChange={(e) => setFilterField(e.target.value)}
                        >
                            <option value="all">All Fields</option>
                            <option value="id">ID</option>
                            <option value="name">Name</option>
                            <option value="email">Email</option>
                            <option value="status">Status</option>
                            <option value="joined">Joined</option>
                        </select>
                        <input 
                            type="text"
                            className="dna-users-search-input"
                            placeholder="Search users..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button className="dna-users-search-btn">
                            <Search size={16} />
                        </button>
                    </div>
                </div>
            </div>
            <div className="dna-users-table-container">
                <table className="dna-users-data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Status</th>
                            <th>Joined</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>
                                    <span className={`dna-users-status ${user.status.toLowerCase()}`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td>{user.joined}</td>
                                <td>
                                    <button 
                                        className="dna-users-action-btn view"
                                        onClick={() => handleView(user.id)}
                                    >
                                        <Eye size={16} />
                                    </button>
                                    <button 
                                        className="dna-users-action-btn edit"
                                        onClick={() => handleEdit(user.id)}
                                    >
                                        <Edit size={16} />
                                    </button>
                                    <button 
                                        className="dna-users-action-btn delete"
                                        onClick={() => handleDelete(user.id)}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UsersManagement;
