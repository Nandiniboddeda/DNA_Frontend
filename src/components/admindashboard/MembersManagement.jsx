import React, { useState } from 'react';
import './MembersManagement.css';

const MembersManagement = ({ onBack }) => {
    const [members] = useState([
        { id: '#M001', name: 'Dr. Sarah Johnson', specialization: 'Cardiology', status: 'Active', patients: 234, joined: '2023-06-15' },
        { id: '#M002', name: 'Dr. Michael Chen', specialization: 'Neurology', status: 'Active', patients: 189, joined: '2023-08-20' },
        { id: '#M003', name: 'Dr. Emily Davis', specialization: 'Pediatrics', status: 'Active', patients: 156, joined: '2023-09-10' },
        { id: '#M004', name: 'Dr. James Wilson', specialization: 'Orthopedics', status: 'Inactive', patients: 98, joined: '2023-11-05' },
        { id: '#M005', name: 'Dr. Lisa Anderson', specialization: 'Dermatology', status: 'Active', patients: 145, joined: '2024-01-12' }
    ]);

    const handleView = (memberId) => {
        console.log('View member:', memberId);
    };

    const handleEdit = (memberId) => {
        console.log('Edit member:', memberId);
    };

    return (
        <div className="dna-members-content">
            <div className="dna-page-header">
                {onBack && (
                    <button className="dna-back-btn" onClick={onBack}>
                        ← Back
                    </button>
                )}
                <h2>Members Management</h2>
            </div>
            <div className="dna-table-container">
                <table className="dna-data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Specialization</th>
                            <th>Status</th>
                            <th>Patients</th>
                            <th>Joined</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {members.map(member => (
                            <tr key={member.id}>
                                <td>{member.id}</td>
                                <td>{member.name}</td>
                                <td>{member.specialization}</td>
                                <td>
                                    <span className={`dna-status ${member.status.toLowerCase()}`}>
                                        {member.status}
                                    </span>
                                </td>
                                <td>{member.patients}</td>
                                <td>{member.joined}</td>
                                <td>
                                    <button 
                                        className="dna-action-btn"
                                        onClick={() => handleView(member.id)}
                                    >
                                        View
                                    </button>
                                    <button 
                                        className="dna-action-btn"
                                        onClick={() => handleEdit(member.id)}
                                    >
                                        Edit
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

export default MembersManagement;
