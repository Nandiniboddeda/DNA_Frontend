import React, { useState } from 'react';
import './MembersManagement.css';
import useAdminUsers from '../../../hooks/AdminHook';

const MembersManagement = ({ onBack }) => {
    const [members, setMembers] = useState([
        { id: '#M001', name: 'Dr. Sarah Johnson', designation: 'Cardiology', status: 'Active', phone: '+1-555-0101', joined: '2023-06-15' },
        { id: '#M002', name: 'Dr. Michael Chen', designation: 'Neurology', status: 'Active', phone: '+1-555-0102', joined: '2023-08-20' },
        { id: '#M003', name: 'Dr. Emily Davis', designation: 'Pediatrics', status: 'Active', phone: '+1-555-0103', joined: '2023-09-10' },
        { id: '#M004', name: 'Dr. James Wilson', designation: 'Orthopedics', status: 'Inactive', phone: '+1-555-0104', joined: '2023-11-05' },
        { id: '#M005', name: 'Dr. Lisa Anderson', designation: 'Dermatology', status: 'Active', phone: '+1-555-0105', joined: '2024-01-12' }
    ]);

    const [showBlockConfirm, setShowBlockConfirm] = useState(null);
    const [blockedMembers, setBlockedMembers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterField, setFilterField] = useState('all');

    const { users, loading } = useAdminUsers();

    console.log("something users", users);
    const handleView = (memberId) => {
        console.log('View member:', memberId);
    };

    const handleEdit = (memberId) => {
        console.log('Edit member:', memberId);
    };

    const handleBlock = (memberId) => {
        setShowBlockConfirm(memberId);
    };

    const handleConfirmBlock = () => {
        console.log('Block member:', showBlockConfirm);

        // Update member status to 'Blocked'
        setMembers(prevMembers =>
            prevMembers.map(member =>
                member.id === showBlockConfirm
                    ? { ...member, status: 'Blocked' }
                    : member
            )
        );

        // Add to blocked members list
        setBlockedMembers(prev => [...prev, showBlockConfirm]);

        alert(`Member ${showBlockConfirm} has been blocked temporarily.`);
        setShowBlockConfirm(null);
    };

    const handleUnblock = (memberId) => {
        console.log('Unblock member:', memberId);

        // Update member status back to 'Active'
        setMembers(prevMembers =>
            prevMembers.map(member =>
                member.id === memberId
                    ? { ...member, status: 'Active' }
                    : member
            )
        );

        // Remove from blocked members list
        setBlockedMembers(prev => prev.filter(id => id !== memberId));

        alert(`Member ${memberId} has been unblocked.`);
    };

    const handleCancelBlock = () => {
        setShowBlockConfirm(null);
    };

    const handleDelete = (memberId) => {
        console.log('Delete member:', memberId);
    };

    // Filter members based on search and filter
    const filteredMembers = members.filter(member => {
        const searchLower = searchTerm.toLowerCase();

        if (filterField === 'all') {
            return Object.values(member).some(value =>
                value.toString().toLowerCase().includes(searchLower)
            );
        } else {
            return member[filterField]?.toString().toLowerCase().includes(searchLower);
        }
    });

    const formatJoinDate = (createdAt) =>{
        if(!createdAt)return "_";
        const date = new Date(createdAt);

        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        })
    }
    return (
        <div className="dna-members-content">
            <div className="dna-members-page-header">
                <div className="dna-members-header-left">
                    {onBack && (
                        <button className="dna-members-back-btn" onClick={onBack}>
                            ← Back
                        </button>
                    )}
                    <h2>Members Management</h2>
                </div>
                <div className="dna-members-header-right">
                    <div className="dna-members-search-container">
                        <select
                            className="dna-members-filter-select"
                            value={filterField}
                            onChange={(e) => setFilterField(e.target.value)}
                        >
                            <option value="all">All Fields</option>
                            <option value="id">ID</option>
                            <option value="name">Name</option>
                            <option value="designation">Designation</option>
                            <option value="phone">Phone</option>
                            <option value="status">Status</option>
                            <option value="joined">Joined</option>
                        </select>
                        <input
                            type="text"
                            className="dna-members-search-input"
                            placeholder="Search members..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button className="dna-members-search-btn">
                            🔍
                        </button>
                    </div>
                </div>
            </div>
            <div className="dna-members-table-container">
                <table className="dna-members-data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Designation</th>
                            <th>Phone</th>
                            <th>Status</th>
                            <th>Joined</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading && (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center' }}>
                                    Loading...
                                </td>
                            </tr>
                        )}

                        {!loading && users.length === 0 && (
                            <tr>
                                <td colSpan="7" style={{ textAlign: 'center' }}>
                                    No members found
                                </td>
                            </tr>
                        )}
                        {!loading && users.map((member, index) => {
                            const status = member.status || "Active";
                            const joined = member.createdAt
                                ? new Date(member.createdAt).toLocaleDateString()
                                : "—";

                            return (
                                <tr key={member._id}>
                                    {/* Default ID: 1,2,3 */}
                                    <td>{index + 1}</td>

                                    <td>{member.fullName || "—"}</td>
                                    <td>{member.designation || "—"}</td>
                                    <td>{member.phoneNo || "—"}</td>

                                    <td>
                                        <span className={`dna-members-status ${status.toLowerCase()}`}>
                                            {status}
                                        </span>
                                    </td>

                                    <td>{formatJoinDate(member.createdAt)}</td>

                                    <td>
                                        <button
                                            className="dna-members-action-btn"
                                            onClick={() => handleView(member._id)}
                                        >
                                            View
                                        </button>

                                        <button
                                            className="dna-members-action-btn"
                                            onClick={() => handleEdit(member._id)}
                                        >
                                            Edit
                                        </button>

                                        {blockedMembers.includes(member._id) ? (
                                            <button
                                                className="dna-members-action-btn"
                                                onClick={() => handleUnblock(member._id)}
                                            >
                                                Unblock
                                            </button>
                                        ) : (
                                            <button
                                                className="dna-members-action-btn block"
                                                onClick={() => handleBlock(member._id)}
                                            >
                                                Block
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}

                    </tbody>
                </table>
            </div>

            {/* Block Confirmation Modal */}
            {showBlockConfirm && (
                <div className="dna-members-confirm-overlay">
                    <div className="dna-members-confirm-modal">
                        <div className="dna-members-confirm-content">
                            <h3>Block Member</h3>
                            <p>Are you sure you want to block this member?</p>
                            <div className="dna-members-confirm-actions">
                                <button
                                    className="dna-members-confirm-btn dna-members-confirm-yes"
                                    onClick={handleConfirmBlock}
                                >
                                    Yes
                                </button>
                                <button
                                    className="dna-members-confirm-btn dna-members-confirm-no"
                                    onClick={handleCancelBlock}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MembersManagement;
