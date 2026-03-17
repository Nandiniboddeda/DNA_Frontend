import React, { useEffect, useState } from 'react';
import './MembersManagement.css';
import { Trash, Search, Eye, Edit, Ban, Loader, Check } from 'lucide-react';
import { useAdminUsersData, useBlockUserInAdmin, useDeleteUserInAdmin, useUpdateMemberRole } from '../../../api/hooks';
import { hasAccess } from '../../../helpers/checkAccess';
import { LoaderIcon } from '../../icons/Loader';
import NetworkProfileView from './membersviewprofile';
import RegistrationForm from '../Users/RegisterForm';
import MemberEdit from './memberedit';
import { useNavigate } from 'react-router-dom';
import { useAppNavigate } from '../../../helpers/navigateHelper';

const MembersManagement = ({ onBack, onModalStateChange }) => {
    const [members, setMembers] = useState([]);
    const [showBlockConfirm, setShowBlockConfirm] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterField, setFilterField] = useState('all');
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
    const [showProfile, setShowProfile] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);
    const [showRoleEditForm, setShowRoleEditForm] = useState(false);
    const [editingMember, setEditingMember] = useState(null);
    const [showEdit, setShowEdit] = useState(false);
    // const [currentPage, setCurrentPage] = useState(1);
    // const [itemsPerPage] = useState(10);

    const { mutate: deleteUserInAdmin, isPending: isDeleteLoading } = useDeleteUserInAdmin();
    const { data, isPending: loading } = useAdminUsersData();
    const { mutate: blockUserInAdmin } = useBlockUserInAdmin();

    const{mutate:updateMemberRole,isPending:isUpdateLoading,isSuccess}=useUpdateMemberRole()


    const users = data?.data || [];
    const totalUsers = data?.totalusers || 0;
    const navigate=useAppNavigate()

    console.log("users in members management", users);

    // useEffect(() => {
    //     setMembers(users);
    // }, [])

    console.log("something users", users);

    useEffect(() => {
        setMembers(users);
    }, [users]);

    // Track all modal states and notify parent component
    useEffect(() => {
        if (onModalStateChange) {
            const hasAnyModalOpen = showBlockConfirm || showDeleteConfirm || showProfile || showRoleEditForm;
            onModalStateChange(hasAnyModalOpen);
        }
    }, [showBlockConfirm, showDeleteConfirm, showProfile, showRoleEditForm, onModalStateChange]);

    const handleView = (memberId) => {
        navigate("/admin/profile",{
            state:{userId:memberId,fromNetwork:true,connectionStatus:"accepted",className:"p-0!"}
        })
    };

    const handleEditRole = (member) => {
        setEditingMember(member);
        setShowRoleEditForm(true);
    };

    const handleCloseRoleEditForm = () => {
        setShowRoleEditForm(false);
        setEditingMember(null);
    };

    const handleRoleEditSubmit = (data) => {
        console.log('Role updated for:', editingMember._id, data);
       
        updateMemberRole({id:editingMember._id,roleId:data.roleId})
        console.log("inhandleRoleEdit Submitttt",editingMember._id,data.roleId)
    };

    const handleCloseProfile = () => {
        setShowProfile(false);
        setSelectedMember(null);
    };

    const handleEdit = (memberId) => {
        const member = members.find(m => m._id === memberId);
        if (member) {
            navigate("/admin/editProfile",{
            state:{memberDetails:member}
       })
        }
    };

    const handleCloseEdit = () => {
        setShowEdit(false);
        setSelectedMember(null);
    };


    const handleConfirmBlock = () => {
        blockUserInAdmin(showBlockConfirm);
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

        alert(`Member ${memberId} has been unblocked.`);
    };

    const handleCancelBlock = () => {
        setShowBlockConfirm(null);
    };

    const handleConfirmDelete = () => {
        deleteUserInAdmin(showDeleteConfirm);
        setShowDeleteConfirm(null);
    };

    const handleCancelDelete = () => {
        setShowDeleteConfirm(null);
    }


    // Filter members based on search and filter
    const filteredMembers = members.filter(member => {
        const searchLower = searchTerm.toLowerCase();
        
        if (searchTerm.trim() === "") {
            return true;
        }
        
        if (filterField === 'all') {
            return Object.values(member).some(value =>
                value && value.toString().toLowerCase().includes(searchLower)
            );
        } else {
            switch(filterField){
                case "id":
                    return member._id?.toString().toLowerCase().includes(searchLower);
                case "name":
                    return member.fullName?.toString().toLowerCase().includes(searchLower);
                case "designation":
                    return member.designation?.toString().toLowerCase().includes(searchLower);
                case "phone":
                    return member.phoneNo?.toString().toLowerCase().includes(searchLower);
                case "status":
                    return (member.status || "Active")?.toString().toLowerCase().includes(searchLower);
                case "joined":
                    const createdAt = member.createdAt;
                    if (!createdAt) return false;
                    
                    const date = new Date(createdAt);
                    const formattedDate = date.toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "2-digit", 
                        year: "numeric"
                    });
                    
                    // Try multiple date formats for better searchability
                    const dateFormats = [
                        formattedDate,                           // DD/MM/YYYY
                        date.toLocaleDateString("en-US"),     // MM/DD/YYYY
                        date.toLocaleDateString(),              // Local format
                        date.toISOString().split('T')[0],       // YYYY-MM-DD
                        date.getDate().toString(),              // Day only
                        date.getMonth().toString(),             // Month only  
                        date.getFullYear().toString()           // Year only
                    ];
                    
                    return dateFormats.some(format => 
                        format && format.toLowerCase().includes(searchLower)
                    );
                default:
                    return member[filterField]?.toString().toLowerCase().includes(searchLower);
            }
        }
    });

    // // Pagination calculations
    // const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);
    // const indexOfLastItem = currentPage * itemsPerPage;
    // const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    // const currentMembers = filteredMembers.slice(indexOfFirstItem, indexOfLastItem);

    // // Reset to page 1 when search or filter changes
    // useEffect(() => {
    //     setCurrentPage(1);
    // }, [searchTerm, filterField]);

    // // Pagination functions
    // const handlePageChange = (pageNumber) => {
    //     setCurrentPage(pageNumber);
    // };

    // const handlePreviousPage = () => {
    //     if (currentPage > 1) {
    //         setCurrentPage(currentPage - 1);
    //     }
    // };

    // const handleNextPage = () => {
    //     if (currentPage < totalPages) {
    //         setCurrentPage(currentPage + 1);
    //     }
    // };

    const formatJoinDate = (createdAt) => {
        if (!createdAt) return "_";
        const date = new Date(createdAt);

        return date.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        })
    }


    useEffect(()=>{
        if(isSuccess){
            handleCloseRoleEditForm();
        }
    },[isSuccess])


    return (
        <div className="dna-members-content">
            {showProfile ? (
                <NetworkProfileView
                    user={selectedMember}
                    onClose={handleCloseProfile}
                />
            ) : showEdit ? (
                <MemberEdit
                    member={selectedMember}
                    onClose={handleCloseEdit}
                    onBack={handleCloseEdit}
                    fromAdmin={true}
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
                        <button className="dna-members-reach-btn">
                            <Search size={20} className="search-icon-members" />
                        </button>
                    </div>
                </div>
            </div>

            {/* // Pagination */}
            {/* {totalPages > 1 && (
                <div className="dna-members-pagination-container">
                    <div className="dna-members-pagination-info">
                        Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredMembers.length)} of {filteredMembers.length} members
                    </div>
                    <div className="dna-members-pagination-controls">
                        <button
                            className="dna-members-pagination-btn dna-members-pagination-prev"
                            onClick={handlePreviousPage}
                            disabled={currentPage === 1}
                        >
                            ← Previous
                        </button>
                        
                        <div className="dna-members-pagination-numbers">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => {
                                // Show first page, last page, current page, and pages around current
                                if (
                                    pageNumber === 1 ||
                                    pageNumber === totalPages ||
                                    (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                                ) {
                                    return (
                                        <button
                                            key={pageNumber}
                                            className={`dna-members-pagination-number ${
                                                currentPage === pageNumber ? 'active' : ''
                                            }`}
                                            onClick={() => handlePageChange(pageNumber)}
                                        >
                                            {pageNumber}
                                        </button>
                                    );
                                } else if (
                                    (pageNumber === currentPage - 2 && pageNumber > 1) ||
                                    (pageNumber === currentPage + 2 && pageNumber < totalPages)
                                ) {
                                    return (
                                        <span key={pageNumber} className="dna-members-pagination-ellipsis">
                                            ...
                                        </span>
                                    );
                                }
                                return null;
                            })}
                        </div>
                        
                        <button
                            className="dna-members-pagination-btn dna-members-pagination-next"
                            onClick={handleNextPage}
                            disabled={currentPage === totalPages}
                        >
                            Next →
                        </button>
                    </div>
                </div>
            )} */}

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
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading && (
                            <tr>
                                <td colSpan="8" style={{ textAlign: 'center' }}>
                                    <LoaderIcon className={"w-full flex justify-center"}/>
                                </td>
                            </tr>
                        )}

                        {!loading && filteredMembers.length === 0 && (
                            <tr>
                                <td colSpan="8" style={{ textAlign: 'center' }}>
                                    No members found
                                </td>
                            </tr>
                        )}
                        {!loading && filteredMembers.map((member, index) => {
                            const status = member.status || "Active";
                            const joined = member.createdAt
                                ? new Date(member.createdAt).toLocaleDateString()
                                : "—";

                            return (
                                <tr key={member._id}>
                                    {/* Default ID: 1,2,3 */}
                                    <td data-label="ID">{index + 1}</td>

                                    <td data-label="Name">{member.fullName || "—"}</td>
                                    <td data-label="Designation">{member.designation || "—"}</td>
                                    <td data-label="Phone">{member.phoneNo || "—"}</td>

                                    <td data-label="Status">
                                        <span className={`dna-members-status ${status.toLowerCase()}`}>
                                            {status}
                                        </span>
                                    </td>

                                    <td data-label="Joined">{formatJoinDate(member.createdAt)}</td>

                                    <td data-label="Role">
                                        <div className="dna-members-role-cell">
                                            <span>{member?.role?.roleName?.charAt(0).toUpperCase() + member?.role?.roleName?.slice(1)}</span>
                                            <button
                                                className="dna-members-role-edit-btn"
                                                onClick={() => handleEditRole(member)}
                                                title="Edit role"
                                            >
                                                <Edit size={14} />
                                            </button>
                                        </div>
                                    </td>

                                    <td data-label="Actions">
                                        <button
                                            className="dna-members-action-btn view"
                                            onClick={() => handleView(member._id)}
                                        >
                                            <Eye size={16} />
                                        </button>

                                       {hasAccess("members:update")&& <button
                                            className="dna-members-action-btn edit"
                                            onClick={() => handleEdit(member._id)}
                                        >
                                            <Edit size={16} />
                                        </button>}

                                        {hasAccess("members:update")&&(member.status === "Blocked" ? (
                                            <button
                                                className="dna-members-action-btn"
                                                onClick={() => setShowBlockConfirm(member._id)}
                                            >
                                                <Ban size={16} />
                                            </button>
                                        ) : (
                                            <button
                                                className="dna-members-action-btn block"
                                                onClick={() => setShowBlockConfirm(member._id)}
                                            >
                                                <Ban size={16} />
                                            </button>
                                        ))}

                                        {hasAccess("members:delete")&&<button
                                            className="dna-members-action-btn delete"
                                            onClick={() => setShowDeleteConfirm(member._id)}
                                        >
                                            <Trash size={14} />
                                        </button>}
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
                            <h3>
                                {members.find(m => m._id === showBlockConfirm)?.status === "Blocked"
                                    ? "Unblock Member"
                                    : "Block Member"}
                            </h3>

                            <p>
                                {members.find(m => m._id === showBlockConfirm)?.status === "Blocked"
                                    ? "Are you sure you want to unblock this member?"
                                    : "Are you sure you want to block this member?"}
                            </p>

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
            {/* DELETE CONFIRM */}
            {
                showDeleteConfirm && (
                    <div className="dna-members-confirm-overlay">
                        <div className="dna-members-confirm-modal">
                            <div className="dna-members-confirm-content">
                                <h3>Delete Member</h3>
                                <p>Are you sure you want to delete this member?</p>

                                <div className="dna-members-confirm-actions">
                                    <button
                                        className="dna-members-confirm-btn dna-members-confirm-yes"
                                        onClick={handleConfirmDelete}
                                    >
                                        Yes
                                    </button>

                                    <button
                                        className="dna-members-confirm-btn dna-members-confirm-no"
                                        onClick={handleCancelDelete}
                                    >
                                        No
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                {showRoleEditForm && editingMember && (
                    <RegistrationForm
                        onClose={handleCloseRoleEditForm}
                        onSuccess={handleRoleEditSubmit}
                        initialData={editingMember}
                        isEditMode={true}
                        fromMembers={true}
                        isCreateUserLoading={isUpdateLoading}
                    />
                )}
                </>
            )}
        </div>
    );
};

export default MembersManagement;
