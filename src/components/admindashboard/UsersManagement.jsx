import React, { useState } from 'react';
import './UsersManagement.css';

const UsersManagement = ({ onBack }) => {
    const [users] = useState([
        { id: '#001', name: 'John Smith', email: 'john.smith@email.com', status: 'Active', joined: '2024-01-15' },
        { id: '#002', name: 'Sarah Johnson', email: 'sarah.j@email.com', status: 'Active', joined: '2024-01-20' },
        { id: '#003', name: 'Michael Chen', email: 'michael.c@email.com', status: 'Inactive', joined: '2024-02-01' },
        { id: '#004', name: 'Emily Davis', email: 'emily.d@email.com', status: 'Active', joined: '2024-02-05' },
        { id: '#005', name: 'James Wilson', email: 'james.w@email.com', status: 'Active', joined: '2024-02-10' }
    ]);

    const handleEdit = (userId) => {
        console.log('Edit user:', userId);
    };

    const handleDelete = (userId) => {
        console.log('Delete user:', userId);
    };

    return (
        <div className="dna-users-content">
            <div className="dna-page-header">
                {onBack && (
                    <button className="dna-back-btn" onClick={onBack}>
                        ← Back
                    </button>
                )}
                <h2>User Management</h2>
            </div>
            <div className="dna-table-container">
                <table className="dna-data-table">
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
                        {users.map(user => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>
                                    <span className={`dna-status ${user.status.toLowerCase()}`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td>{user.joined}</td>
                                <td>
                                    <button 
                                        className="dna-action-btn"
                                        onClick={() => handleEdit(user.id)}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        className="dna-action-btn danger"
                                        onClick={() => handleDelete(user.id)}
                                    >
                                        Delete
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
