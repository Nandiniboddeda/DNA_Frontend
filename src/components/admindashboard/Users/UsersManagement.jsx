import React, { useEffect, useState } from 'react';
import { Eye, Edit, Trash2, Search, Loader } from 'lucide-react';
import './UsersManagement.css';
import { useCreateUser, useDeleteUser, useGetAllUsersByAdmin, useUpdateUser } from '../../../api/hooks';
import Register from '../../Register';
import RegistrationForm from './RegisterForm';
import { LoaderIcon } from '../../icons/Loader';
import { hasAccess } from '../../../helpers/checkAccess';
import { toast } from 'react-toastify';

const UsersManagement = ({ onBack }) => {
    const [users] = useState([
        { id: '#001', name: 'John Smith', email: 'john.smith@email.com', status: 'Active', joined: '2024-01-15' },
        { id: '#002', name: 'Sarah Johnson', email: 'sarah.j@email.com', status: 'Active', joined: '2024-01-20' },
        { id: '#003', name: 'Michael Chen', email: 'michael.c@email.com', status: 'Inactive', joined: '2024-02-01' },
        { id: '#004', name: 'Emily Davis', email: 'emily.d@email.com', status: 'Active', joined: '2024-02-05' },
        { id: '#005', name: 'James Wilson', email: 'james.w@email.com', status: 'Active', joined: '2024-02-10' }
    ]);
    
    const{data:usersByAdmin,isPending:isUsersLoading}=useGetAllUsersByAdmin()
    const{mutate:createUser,isPending:isCreateUserLoading,isSuccess:isUserCreationSuccess}=useCreateUser()
    const{mutate:updateUser,isPending:isUpdateLoading,isSuccess:isUpdateSuccess}=useUpdateUser()
    const{mutate:deleteUser,isPending:isDeletePending,isSuccess:isDeleteSuccess}=useDeleteUser()



    const [searchTerm, setSearchTerm] = useState('');
    const [filterField, setFilterField] = useState('all');
    const [showAddUser,setShowAddUser]=useState(false)
    const [editingMember, setEditingMember] = useState(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

    const handleView = (userId) => {
        console.log('View user:', userId);
    };

    const handleEdit = (user) => {
        setEditingMember(user)
        setShowAddUser(true) 
        console.log('Edit user:', userId);
    };

    const handleDelete = (user) => {
        console.log('Delete user:', user);
        setSelectedUser(user);
        setShowDeleteConfirm(true);
    };

    const handleConfirmDelete = () => {
        if (selectedUser) {
            deleteUser(selectedUser._id, {
                onSuccess: () => {
                    toast.success(`User ${selectedUser.fullName} has been deleted successfully`);
                    setShowDeleteConfirm(false);
                    setSelectedUser(null);
                },
                onError: () => {
                    toast.error(`Failed to delete user ${selectedUser.fullName}`);
                    setShowDeleteConfirm(false);
                    setSelectedUser(null);
                }
            });
        }
    };

    const handleCancelDelete = () => {
        setShowDeleteConfirm(false);
        setSelectedUser(null);
    };

    // Filter users based on search and filter
    const filteredUsers = usersByAdmin?.data?.filter(user => {
        const searchLower = searchTerm.toLowerCase();
         
        if (filterField === 'all') {
            return Object.values(user).some(value => 
                value.toString().toLowerCase().includes(searchLower)
            );
        } else {
            return user[filterField]?.toString().toLowerCase().includes(searchLower);
        }
    });

    const handleCreateUser=(credentials, action = 'login')=>{
        createUser(credentials)
        console.log("credentials",credentials,action)
    }
    const handleUpdateUser=(data)=>{
        updateUser({...data,id:editingMember._id})
    }


    useEffect(()=>{
        if(isUserCreationSuccess||isUpdateSuccess) {
            setShowAddUser(false)
        }
    },[isUserCreationSuccess,isUpdateSuccess])

    console.log("users in usersManagement",usersByAdmin)

    return (
        <div className="dna-users-content">
            {showAddUser&&<RegistrationForm
                onLoginRedirect={handleCreateUser}
                onSuccess={handleUpdateUser} 
                onClose={()=>setShowAddUser(false)} 
                isCreateUserLoading={isCreateUserLoading||isUpdateLoading}
                initialData={editingMember}
                isEditMode={!!editingMember}
            />}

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
                        <button className="dna-users-reach-btn">
                            <Search size={20} className="search-icon-users" />
                        </button>
                    </div>
                   {hasAccess("users:write")&& 
                   <button className="dna-users-add-user-btn" onClick={()=>{
                    setShowAddUser(true)
                    setEditingMember(null)
                    }}>
                        Add User
                    </button>}
                </div>
            </div>
            <div className="dna-users-table-container">
                <table className="dna-users-data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            isUsersLoading ? (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center' }}>
                                        <LoaderIcon className={"w-full flex justify-center"}/>
                                    </td>

                                </tr>) : (!filteredUsers || filteredUsers?.length === 0) && (
                                    <tr>
                                        <td colSpan="6" style={{ textAlign: 'center' }}>
                                            <span>There are no Users created</span>
                                        </td>

                                    </tr>
                                )
                        }
                        {filteredUsers?.length>0&&filteredUsers.map(user => (
                            <tr key={user._id}>
                                <td data-label="ID">{user._id}</td>
                                <td data-label="Name">{user.fullName}</td>
                                <td data-label="Email">{user.email}</td>
                                <td data-label="Role">
                                    <span className={`dna-users-status ${user?.status?.toLowerCase()}`}>
                                        {user?.role?.roleName?.charAt(0).toUpperCase() + user?.role?.roleName?.slice(1)}

                                    </span>
                                </td>                           
                                <td data-label="Actions">
                                    {/* <button 
                                        className="dna-users-action-btn view"
                                        onClick={() => handleView(user?.id)}
                                    >
                                        <Eye size={16} />
                                    </button> */}
                                   {hasAccess("users:update")&& <button 
                                        className="dna-users-action-btn edit"
                                        onClick={() => handleEdit(user)}
                                    >
                                        <Edit size={16} />
                                    </button>}
                                    {hasAccess("users:delete")&&<button 
                                        className="dna-users-action-btn delete"
                                        onClick={() => handleDelete(user)}
                                    >
                                        <Trash2 size={16} />
                                    </button>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && selectedUser && (
                <div className="dna-users-confirm-overlay">
                    <div className="dna-users-confirm-modal">
                        <div className="dna-users-confirm-content">
                            <h3>Delete User</h3>
                            <p>
                                Are you sure you want to delete user <strong>{selectedUser.fullName}</strong>? 
                                This action cannot be undone.
                            </p>
                            <div className="dna-users-confirm-actions">
                                <button
                                    className="dna-users-confirm-btn dna-users-confirm-cancel"
                                    onClick={handleCancelDelete}
                                >
                                    Cancel
                                </button>
                                <button
                                    className="dna-users-confirm-btn dna-users-confirm-delete"
                                    onClick={handleConfirmDelete}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UsersManagement;
