import React, { useEffect, useState } from 'react';
import './Payment.css';
import { Search, Eye, Check, X } from 'lucide-react';
import { useAdminUsersData, useGetPaymentUsers, usePaymentMail, usePaymentVerified } from '../../../api/hooks';
import { hasAccess } from '../../../helpers/checkAccess';
import { IoIosMail } from "react-icons/io";
import { toast } from 'react-toastify';
import { LoaderIcon } from '../../icons/Loader';

const PaymentManagement = ({ onBack }) => {
    const [payments, setPayments] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterField, setFilterField] = useState('all');
    const [showPopup, setShowPopup] = useState(false);
    const [popupMessage, setPopupMessage] = useState('');
    const [showViewPopup, setShowViewPopup] = useState(false);
    const [selectedPayment, setSelectedPayment] = useState(null);
    const [pendingAction, setPendingAction] = useState(null);

    const { data: getPaymentUsers, isPending: loading } = useGetPaymentUsers();
    const { mutate: paymentVerified, isPending: verifying } = usePaymentVerified();
    const {mutate: paymentMail} = usePaymentMail();

    const users = getPaymentUsers?.data || [];
    // const totalUsers = data?.totalusers || 0;

    // Transform user data to payment data based on schema
    useEffect(() => {
        if (users && users.length > 0) {
            const paymentData = users.map((user, index) => ({
                id: index + 1,
                userId: user._id,
                name: user.fullName || "—",
                phone: user.phoneNo || "—",
                paymentReferenceId: user.paymentRefId || "—",
                status: user.paymentStatus || "pending",
                joined: user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-GB') : "—",
                amount: getPaymentAmount(user.paymentStatus),
                paymentRefImg: user.paymentRefImg || null,
                email: user.email || "—",
                designation: user.designation || "—",
                hospitalName: user.hospitalName || "—"
            }));
            setPayments(paymentData);
        }
    }, [users]);

    // Helper function to determine payment amount based on status
    const getPaymentAmount = (status) => {
        switch (status) {
            case 'paid':
                return '$299.00';
            case 'pending':
                return '$299.00';
            case 'failed':
                return '$299.00';
            default:
                return '$299.00';
        }
    };

    const handleView = (payment) => {
        console.log('View payment details:', payment);
        setSelectedPayment(payment);
        setShowViewPopup(true);
    };

    const closeViewPopup = () => {
        setShowViewPopup(false);
        setSelectedPayment(null);
    };

    const handleVerified = (payment) => {
        console.log('Verify payment:', payment);
        setSelectedPayment(payment);
        setPopupMessage(`Are you sure you want to verify payment for ${payment.name}?`);
        setShowPopup(true);
        console.log("payment.userId",payment.userId)
        setPendingAction(() => () => {
            paymentVerified({userId: payment.userId},
                {
                onSuccess: () => {
                    setPayments(prev =>
                        prev.filter(p => p.userId !== payment.userId)
                    );
                }
            }
            );
            closePopup();
        });
    };

    const handleReject = (payment) => {
        console.log('Reject payment:', payment);
        setSelectedPayment(payment);
        setPopupMessage(`Are you sure you want to reject payment for ${payment.name}?`);
        setShowPopup(true);
        setPendingAction(() => () => {
            setPayments(prevPayments =>
                prevPayments.map(p =>
                    p.id === payment.id
                        ? { ...p, status: 'rejected' }
                        : p
                )
            );
            setPopupMessage(`Payment for ${payment.name} has been rejected.\nPayment Reference ID: ${payment.paymentReferenceId}`);
        });
    };

    const handleMail = (payment) => {
        console.log('Send payment notification mail:', payment);
        setSelectedPayment(payment);
        setPopupMessage(`Are you sure you want to send payment notification email to ${payment.name}?`);
        setShowPopup(true);
        setPendingAction(() => () => {
            paymentMail(payment.userId, {
                onSuccess: () => {
                    toast.success(`Payment notification email sent to ${payment.name}`);
                },
                onError: () => {
                    toast.error(`Failed to send payment notification email to ${payment.name}`);
                }
            });
            closePopup();
        });
    };

    const closePopup = () => {
        setShowPopup(false);
        setPopupMessage('');
        setPendingAction(null);
    };

    const confirmAction = () => {
        if (pendingAction) {
            pendingAction();
            setPendingAction(null);
        }
    };

    // Filter payments based on search and filter
    const filteredPayments = payments.filter(payment => {
        const searchLower = searchTerm.toLowerCase();

        if (filterField === 'all') {
            return Object.values(payment).some(value =>
                value.toString().toLowerCase().includes(searchLower)
            );
        } else {
            return payment[filterField]?.toString().toLowerCase().includes(searchLower);
        }
    });

    const formatJoinDate = (dateString) => {
        if (!dateString) return "_";
        return dateString;
    };
    
    return (
        <div className="dna-members-content">
            <div className="dna-members-page-header">
                <div className="dna-members-header-left">
                    {onBack && (
                        <button className="dna-members-back-btn" onClick={onBack}>
                            ← Back
                        </button>
                    )}
                    <h2>Payment Management</h2>
                </div>
                <div className="dna-members-header-right">
                    <div className="dna-payment-search-container">
                        <select
                            className="dna-payment-filter-select"
                            value={filterField}
                            onChange={(e) => setFilterField(e.target.value)}
                        >
                            <option value="all">All Fields</option>
                            <option value="id">ID</option>
                            <option value="name">Name</option>
                            <option value="phone">Phone</option>
                            <option value="status">Status</option>
                            <option value="joined">Joined</option>
                            <option value="amount">Amount</option>
                            <option value="paymentReferenceId">Payment Reference ID</option>
                        </select>
                        <input
                            type="text"
                            className="dna-payment-search-input"
                            placeholder="Search payments..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button className="dna-payment-reach-btn">
                            <Search size={20} className="search-icon-payment" />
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
                            <th>Phone</th>
                            <th>Status</th>
                            <th>Joined</th>
                            <th>Amount</th>
                            <th>Payment Reference ID</th>
                            {hasAccess("payments:update")&&<th>Actions</th>}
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

                        {!loading && payments.length === 0 && (
                            <tr>
                                <td colSpan="8" style={{ textAlign: 'center' }}>
                                    No payments found
                                </td>
                            </tr>
                        )}
                        {!loading && filteredPayments.map((payment) => {
                            const status = payment.status || "pending";

                            return (
                                <tr key={payment.id}>
                                    <td data-label="ID">{payment.id}</td>
                                    <td data-label="Name">{payment.name || "—"}</td>
                                    <td data-label="Phone">{payment.phone || "—"}</td>
                                    <td data-label="Status">
                                        <span className={`dna-members-status ${status.toLowerCase()}`}>
                                            {status}
                                        </span>
                                    </td>
                                    <td data-label="Joined">{formatJoinDate(payment.joined)}</td>
                                    <td data-label="Amount">{payment.amount || "—"}</td>
                                    <td data-label="Payment Reference ID">{payment.paymentReferenceId || "—"}</td>
                                    {hasAccess("payments:update")&&<td data-label="Actions">
                                        <button
                                            className="dna-members-action-btn view"
                                            onClick={() => handleView(payment)}
                                        >
                                            <Eye size={16} />
                                        </button>

                                        <button
                                            className="dna-members-action-btn verified"
                                            onClick={() => handleVerified(payment)}
                                            title="Verify Payment"
                                        >
                                            <Check size={16} />
                                        </button>

                                        {/* <button
                                            className="dna-members-action-btn reject"
                                            onClick={() => handleReject(payment)}
                                            title="Reject Payment"
                                        >
                                            <X size={16} />
                                        </button> */}
                                        <button
                                            className="dna-members-action-btn reject"
                                            onClick={() => handleMail(payment)}
                                            title="Payment Notification"
                                        >
                                            <IoIosMail size={16} />
                                        </button>
                                    </td>}
                                </tr>
                            );
                        })}

                    </tbody>
                </table>
            </div>

            {/* View Payment Details Popup */}
            {showViewPopup && selectedPayment && (
                <div className="payment-view-popup-overlay" onClick={closeViewPopup}>
                    <div className="payment-view-popup-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="payment-view-popup-content">
                            <div className="payment-view-popup-header">
                                <h3>Payment Details</h3>
                                <button className="payment-popup-close" onClick={closeViewPopup}>
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="payment-view-popup-body">
                                <div className="payment-view-image-container">
                                    <img
                                        src={selectedPayment?.paymentRefImg ||"https://img.freepik.com/free-vector/gradient-installment-illustration_23-2149397487.jpg?semt=ais_hybrid&w=740&q=80"}
                                        alt="Payment Illustration"
                                        className="payment-view-image"
                                    />

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            )}

            {/* Status Confirmation Popup */}
            {showPopup && (
                <div className="payment-popup-overlay" onClick={closePopup}>
                    <div className="payment-popup-modal" onClick={(e) => e.stopPropagation()}>
                        <div className="payment-popup-content">
                            <div className="payment-popup-header">
                                <h3>{pendingAction ? 'Confirm Action' : 'Payment Status Updated'}</h3>
                                <button className="payment-popup-close" onClick={closePopup}>
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="payment-popup-body">
                                <p>{popupMessage}</p>
                            </div>
                            <div className="payment-popup-footer">
                                {pendingAction ? (
                                    <>
                                        <button className="payment-popup-btn payment-popup-cancel" onClick={closePopup}>
                                            Cancel
                                        </button>
                                        <button className="payment-popup-btn" onClick={confirmAction}>
                                            Confirm
                                        </button>
                                    </>
                                ) : (
                                    <button className="payment-popup-btn" onClick={closePopup}>
                                        OK
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PaymentManagement;