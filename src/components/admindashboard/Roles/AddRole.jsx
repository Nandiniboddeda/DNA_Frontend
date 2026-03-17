import React, { useState, useEffect } from 'react';
import './RoleManagement.css';
import { FiBarChart2, FiUsers, FiShield, FiUser, FiCalendar, FiSettings, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { useCreateRole, useUpdateRole } from '../../../api/hooks';
import { MdPayments } from "react-icons/md";
import { FaHandshakeAngle } from "react-icons/fa6";


const AddRole = ({ onBack, onAddRole, editingRole }) => {
    const [formData, setFormData] = useState({
        name:'',
        description: '',
        permissions: {},
        id:null
    });

    const [selectedModule, setSelectedModule] = useState('dashboard'); // Default to dashboard
    const{mutate:addRole,isPending:roleLoading}=useCreateRole()
    const{mutate:updateRole,isPending:roleUpdateLoading}=useUpdateRole()
    const [dashboardAccess, setDashboardAccess] = useState(editingRole?.dashboardAccess || "member");


    // All admin dashboard modules with their permissions based on actual dashboard structure
    const modulePermissions = {
        dashboard: {
            write: false,
            read: false,
            update: false,
            delete: false
        },
        users: {
            write: false,
            read: false,
            update: false,
            delete: false
        },
        roles: {
            write: false,
            read: false,
            update: false,
            delete: false
        },
        members: {
            write: false,
            read: false,
            update: false,
            delete: false
        },
        events: {
            write: false,
            read: false,
            update: false,
            delete: false
        },
        payments: {
            write: false,
            read: false,
            update: false,
            delete: false
        },
        network: {
            write: false,
            read: false,
            update: false,
            delete: false
        },
        settings: {
            write: false,
            read: false,
            update: false,
            delete: false
        }
    };

   

    const [permissions, setPermissions] = useState(modulePermissions);

    const moduleLabels = {
        // dashboard: 'Dashboard',
        users: 'Users',
        roles: 'Role Management',
        members: 'Members',
        events: 'Events',
        payments:"Payments",
        network:"Network",
        settings: 'Settings'
    };

    const moduleIcons = {
        // dashboard: <FiBarChart2 />,
        users: <FiUsers />,
        roles: <FiShield />,
        members: <FiUser />,
        events: <FiCalendar />,
        network:<FaHandshakeAngle />,
        payments:<MdPayments />,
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
            permissions: permissionsArray,
            dashboardAccess
        });
    };

    const handleSelectAll = (module) => {
        setPermissions(prev => ({
            ...prev,
            [module]: {
                write: true,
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
                write: false,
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

    const handleCreateRole=()=>{
    const accesses=[]
    Object.keys(permissions).forEach(request=>{
        const access=permissions[request]
        if(access["write"]) accesses.push(`${request}:write`)
        if(access["update"]) accesses.push(`${request}:update`)
        if(access["delete"]) accesses.push(`${request}:delete`)
        if(access["read"]) accesses.push(`${request}:read`)
       })

       console.log("Accessessss",accesses)
       if(editingRole){
        updateRole({
        roleId:formData.id,
        body:{
            role:formData.name,
            access:accesses,
            dashboardAccess
            }
        })
        return;
       }

       addRole({
        role:formData.name,
        access:accesses,
        dashboardAccess
        })
    }

    console.log("permissions",permissions)
    console.log("formData in addRole",formData,editingRole)



     useEffect(() => {
        if (editingRole) {
            setFormData({
                name: editingRole.roleName,
                description: editingRole.description,
                permissions: {},
                id:editingRole._id
            });
            
            // Convert permissions array back to object format
            const convertedPermissions = { ...modulePermissions };
            editingRole?.access?.forEach(acc => {
                const [module, action] = acc.split(':');
                if (convertedPermissions[module] && convertedPermissions[module][action] !== undefined) {
                    convertedPermissions[module][action] = true;
                }
            });
            setPermissions(convertedPermissions);
        }
    }, [editingRole]);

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
                                {<div className="access-tab rf-dashboard-toggle-row">
                                    <div className="rf-dashboard-toggle-info">
                                        <span className="rf-dashboard-toggle-label">Dashboard Access</span>
                                        <span className="rf-dashboard-toggle-sub">
                                            Redirects to{" "}
                                            <strong>
                                                {dashboardAccess === "admin" ? "Admin Dashboard" : "Members Dashboard"}
                                            </strong>
                                        </span>
                                    </div>

                                    <div
                                        className="rf-toggle-track"
                                        role="switch"
                                        aria-checked={dashboardAccess === "admin"}
                                        aria-label="Dashboard access toggle"
                                        onClick={() => setDashboardAccess(d => d === "admin" ? "member" : "admin")}
                                    >
                                        <div className={`rf-toggle-pill ${dashboardAccess === "member" ? "rf-right" : ""}`} />
                                        <span className={`rf-toggle-option ${dashboardAccess === "admin" ? "rf-active" : "rf-inactive"}`}>
                                            Admin
                                        </span>
                                        <span className={`rf-toggle-option ${dashboardAccess === "member" ? "rf-active" : "rf-inactive"}`}>
                                            Members
                                        </span>
                                    </div>
                                </div>}
                                <div className="comprehensive-permissions">
                                    <div className="permissions-table-header">
                                        <h4>Module Permissions</h4>
                                    </div>
                                    <div className="comprehensive-table-container">
                                        <table className="comprehensive-permissions-table">
                                            <thead>
                                                <tr>
                                                    <th>Module</th>
                                                    <th>Write</th>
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
                                                                    checked={permissions[module].write}
                                                                    onChange={() => handlePermissionToggle(module, 'write')}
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
                            onClick={handleCreateRole}
                        >
                            {editingRole ? 
                          (roleUpdateLoading?"Updating...":'Update' ):
                             (roleLoading?"Creating...":'Create')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddRole;
