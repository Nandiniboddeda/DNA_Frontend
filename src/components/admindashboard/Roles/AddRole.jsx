import React, { useState, useEffect } from 'react';
import './RoleManagement.css';
import { FiBarChart2, FiUsers, FiShield, FiUser, FiCalendar, FiSettings, FiEdit2, FiTrash2 } from 'react-icons/fi';

const AddRole = ({ onBack, onAddRole, editingRole }) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        permissions: {}
    });

    const [selectedModule, setSelectedModule] = useState('dashboard'); // Default to dashboard

    // All admin dashboard modules with their permissions based on actual dashboard structure
    const modulePermissions = {
        dashboard: {
            create: false,
            read: false,
            update: false,
            delete: false
        },
        users: {
            create: false,
            read: false,
            update: false,
            delete: false
        },
        roles: {
            create: false,
            read: false,
            update: false,
            delete: false
        },
        members: {
            create: false,
            read: false,
            update: false,
            delete: false
        },
        events: {
            create: false,
            read: false,
            update: false,
            delete: false
        },
        settings: {
            create: false,
            read: false,
            update: false,
            delete: false
        }
    };

    useEffect(() => {
        if (editingRole) {
            setFormData({
                name: editingRole.name,
                description: editingRole.description,
                permissions: {}
            });
            
            // Convert permissions array back to object format
            const convertedPermissions = { ...modulePermissions };
            editingRole.permissions.forEach(perm => {
                const [module, action] = perm.split('_');
                if (convertedPermissions[module] && convertedPermissions[module][action] !== undefined) {
                    convertedPermissions[module][action] = true;
                }
            });
            setPermissions(convertedPermissions);
        }
    }, [editingRole]);

    const [permissions, setPermissions] = useState(modulePermissions);

    const moduleLabels = {
        dashboard: 'Dashboard',
        users: 'Users',
        roles: 'Role Management',
        members: 'Members',
        events: 'Events',
        settings: 'Settings'
    };

    const moduleIcons = {
        dashboard: <FiBarChart2 />,
        users: <FiUsers />,
        roles: <FiShield />,
        members: <FiUser />,
        events: <FiCalendar />,
        settings: <FiSettings />
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePermissionToggle = (module, action) => {
        setPermissions(prev => ({
            ...prev,
            [module]: {
                ...prev[module],
                [action]: !prev[module][action]
            }
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!formData.name.trim()) {
            alert('Please enter a role name');
            return;
        }

        // Convert permissions to array format for storage
        const permissionsArray = [];
        Object.keys(permissions).forEach(module => {
            Object.keys(permissions[module]).forEach(action => {
                if (permissions[module][action]) {
                    permissionsArray.push(`${module}_${action}`);
                }
            });
        });

        if (permissionsArray.length === 0) {
            alert('Please select at least one permission');
            return;
        }

        onAddRole({
            name: formData.name,
            description: formData.description,
            permissions: permissionsArray
        });
    };

    const handleSelectAll = (module) => {
        setPermissions(prev => ({
            ...prev,
            [module]: {
                create: true,
                read: true,
                update: true,
                delete: true
            }
        }));
    };

    const handleDeselectAll = (module) => {
        setPermissions(prev => ({
            ...prev,
            [module]: {
                create: false,
                read: false,
                update: false,
                delete: false
            }
        }));
    };

    const getModulePermissionCount = (module) => {
        const modulePerms = permissions[module];
        return Object.values(modulePerms).filter(Boolean).length;
    };

    const getModulePermissionStatus = (module) => {
        const count = getModulePermissionCount(module);
        if (count === 0) return 'none';
        if (count === 4) return 'all';
        return 'partial';
    };

    return (
        <div className="add-role-page">
            <div className="dna-members-page-header">
                <div className="dna-members-header-left">
                    <button className="dna-members-back-btn" onClick={onBack}>
                        ← Back
                    </button>
                    <h2>{editingRole ? 'Update Role' : 'Add New Role'}</h2>
                </div>
            </div>

            <div className="add-role-container">
                <form onSubmit={handleSubmit} className="role-form">
                    <div className="form-section">
                        <h3>Role Information</h3>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="name">Role Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="Enter role name"
                                    className="form-input"
                                    required
                                />
                            </div>
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="description">Description</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="Enter role description"
                                    className="form-textarea"
                                    rows="3"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>Permissions</h3>
                        <div className="permissions-layout">
                            {/* Right Panel - Comprehensive Permissions Table */}
                            <div className="permissions-panel-full">
                                <div className="comprehensive-permissions">
                                    <div className="permissions-table-header">
                                        <h4>Module Permissions</h4>
                                    </div>
                                    <div className="comprehensive-table-container">
                                        <table className="comprehensive-permissions-table">
                                            <thead>
                                                <tr>
                                                    <th>Module</th>
                                                    <th>Create</th>
                                                    <th>Read</th>
                                                    <th>Update</th>
                                                    <th>Delete</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {Object.keys(moduleLabels).map(module => (
                                                    <tr key={module}>
                                                        <td className="module-name-cell">
                                                            <div className="module-cell-content">
                                                                <span className="module-cell-icon">
                                                                    {moduleIcons[module]}
                                                                </span>
                                                                <span className="module-cell-name">
                                                                    {moduleLabels[module]}
                                                                </span>
                                                            </div>
                                                        </td>
                                                        <td className="permission-cell">
                                                            <label className="permission-switch">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={permissions[module].create}
                                                                    onChange={() => handlePermissionToggle(module, 'create')}
                                                                />
                                                                <span className="switch-slider"></span>
                                                            </label>
                                                        </td>
                                                        <td className="permission-cell">
                                                            <label className="permission-switch">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={permissions[module].read}
                                                                    onChange={() => handlePermissionToggle(module, 'read')}
                                                                />
                                                                <span className="switch-slider"></span>
                                                            </label>
                                                        </td>
                                                        <td className="permission-cell">
                                                            <label className="permission-switch">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={permissions[module].update}
                                                                    onChange={() => handlePermissionToggle(module, 'update')}
                                                                />
                                                                <span className="switch-slider"></span>
                                                            </label>
                                                        </td>
                                                        <td className="permission-cell">
                                                            <label className="permission-switch">
                                                                <input
                                                                    type="checkbox"
                                                                    checked={permissions[module].delete}
                                                                    onChange={() => handlePermissionToggle(module, 'delete')}
                                                                />
                                                                <span className="switch-slider"></span>
                                                            </label>
                                                        </td>
                                                        <td className="actions-cell">
                                                            <div className="row-actions">
                                                                <button
                                                                    type="button"
                                                                    className="select-all-btn"
                                                                    onClick={() => handleSelectAll(module)}
                                                                >
                                                                    Select All
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    className="deselect-all-btn"
                                                                    onClick={() => handleDeselectAll(module)}
                                                                >
                                                                    Deselect All
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="form-actions-right">
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onBack}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="save-btn"
                        >
                            {editingRole ? 'Update' : 'Create'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddRole;
