import React, { useState, useEffect } from 'react';
import './RoleManagement.css';
// import AddRole from './AddRole';
import { FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { useFetchAllRoles } from '../../../api/hooks';

const RoleManagement = ({ onBack }) => {
    // const [roles, setRoles] = useState([]);
    const [showAddRole, setShowAddRole] = useState(false);
    const [editingRole, setEditingRole] = useState(null);

    const {data:roles,isPending:isRoleFetchLoading}=useFetchAllRoles()
    console.log("Roles in rolemanage,ent",roles)
    // Sample permissions
    const availablePermissions = [
        { id: 'dashboard', label: 'View Dashboard' },
        { id: 'users', label: 'Manage Users' },
        { id: 'members', label: 'Manage Members' },
        { id: 'events', label: 'Manage Events' },
        { id: 'settings', label: 'Manage Settings' },
        { id: 'roles', label: 'Manage Roles' }
    ];

    // useEffect(() => {
    //     // Load sample roles
    //     const sampleRoles = [
    //         {
    //             id: 1,
    //             name: 'Super Admin',
    //             description: 'Full access to all system features',
    //             permissions: ['dashboard', 'users', 'members', 'events', 'settings', 'roles'],
    //             userCount: 2,
    //             createdAt: '2024-01-15'
    //         },
    //         {
    //             id: 2,
    //             name: 'Admin',
    //             description: 'Administrative access with limited permissions',
    //             permissions: ['dashboard', 'users', 'members', 'events'],
    //             userCount: 5,
    //             createdAt: '2024-01-20'
    //         },
    //         {
    //             id: 3,
    //             name: 'Manager',
    //             description: 'Management access for specific modules',
    //             permissions: ['dashboard', 'members', 'events'],
    //             userCount: 12,
    //             createdAt: '2024-02-01'
    //         },
    //         {
    //             id: 4,
    //             name: 'Viewer',
    //             description: 'Read-only access to dashboard and reports',
    //             permissions: ['dashboard'],
    //             userCount: 25,
    //             createdAt: '2024-02-10'
    //         }
    //     ];
    //     setRoles(sampleRoles);
    // }, []);

    const handleAddRole = (newRoleData) => {
        if (editingRole) {
            // Update existing role
            const updatedRoles = roles.map(role => 
                role.id === editingRole.id 
                    ? { ...role, name: newRoleData.name, description: newRoleData.description, permissions: newRoleData.permissions }
                    : role
            );
            // setRoles(updatedRoles);
            setEditingRole(null);
        } else {
            // Add new role
            const newRole = {
                id: roles.length + 1,
                name: newRoleData.name,
                description: newRoleData.description,
                permissions: newRoleData.permissions,
                userCount: 0,
                createdAt: new Date().toISOString().split('T')[0]
            };
            // setRoles([...roles, newRole]);
        }
        setShowAddRole(false);
    };


    const handleDeleteRole = (roleId) => {
        if (window.confirm('Are you sure you want to delete this role?')) {
            // setRoles(roles.filter(role => role.id !== roleId));
        }
    };

    const openEditModal = (role) => {
        setEditingRole(role);
        setShowAddRole(true);
    };


    return (
        <div className="role-management">
            {showAddRole ? (
                <AddRole 
                    onBack={() => setShowAddRole(false)}
                    onAddRole={handleAddRole}
                    editingRole={editingRole}
                />
            ) : (
                <>
                    <div className="dna-members-page-header">
                        <div className="dna-members-header-left">
                            {onBack && (
                                <button className="dna-members-back-btn" onClick={onBack}>
                                    ← Back
                                </button>
                            )}
                            <h2>Role Management</h2>
                        </div>
                        <div className="dna-members-header-right">
                            <button 
                                className="add-role-btn"
                                onClick={() => setShowAddRole(true)}
                            >
                                + Add New Role
                            </button>
                        </div>
                    </div>

                    <div className="roles-grid">
                        {roles?.data?.data?.map(role => (
                            <div key={role.id} className="role-card">
                                <div className="role-header-info">
                                    <h3>{role.roleName}</h3>
                                    <div className="role-actions">
                                        <button 
                                            className="edit-btn"
                                            onClick={() => openEditModal(role)}
                                        >
                                            <FiEdit2 />
                                        </button>
                                        <button 
                                            className="delete-btn"
                                            onClick={() => handleDeleteRole(role.id)}
                                        >
                                            <FiTrash2 />
                                        </button>
                                    </div>
                                </div>
                                <p className="role-description">{role.description}</p>
                                <div className="role-permissions">
                                    <h4>Permissions:</h4>
                                    <div className="permissions-list">
                                        {role.access.map(permId => {
                                            const permission = availablePermissions.find(p => p.id === permId);
                                            return  (
                                                <span key={permId} className="permission-tag">
                                                    {permId}
                                                </span>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                </>
            )}
        </div>
    );
};

export default RoleManagement;
