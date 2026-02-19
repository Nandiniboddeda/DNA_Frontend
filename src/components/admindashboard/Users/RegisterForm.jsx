

import { useState } from "react";
import "./RegisterForm.css"
import { SectionDivider } from "../../../helpers/SectionDivider";
import { ErrorMsg } from "../../../helpers/ErrorMsg";
import { useFetchAllRoles } from "../../../api/hooks";
import { RoleSelector } from "./RoleSelector";


export default function RegistrationForm({ onClose, onLoginRedirect, onSuccess, isCreateUserLoading, initialData, isEditMode=false,fromMembers=false }) {

  const [form, setForm] = useState({
    fullName: initialData?.fullName || "", 
    email: initialData?.email || "", 
    password: "", 
    bio: initialData?.bio || "", 
    phoneNo: initialData?.phoneNo || "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRoles, setSelectedRoles] = useState(initialData?.role ? [initialData.role] : []);
  const [roleToAdd, setRoleToAdd] = useState(initialData?.role._id || "");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [rolesFocused, setRolesFocused] = useState(false);
  const [dashboardAccess, setDashboardAccess] = useState(initialData?.dashboardAccess || "member");

  const{data:rolesData}=useFetchAllRoles()
  console.log("initial Data in register Form",initialData)
  // ── Handlers ────────────────────────────────────────────────────────────────

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(e => ({ ...e, [name]: "" }));
  };

  // ── Validation ───────────────────────────────────────────────────────────────

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2)
      errs.fullName = "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address.";
    if (!isEditMode && (!form.password || form.password.length < 8))
      errs.password = "Password must be at least 8 characters.";
    if (isEditMode && form.password && form.password.length < 8)
      errs.password = "Password must be at least 8 characters.";
    if (!form.phoneNo.trim() || form.phoneNo.trim().length < 7)
      errs.phoneNo = "Enter a valid phone number.";
    if (roleToAdd === "")
      errs.roles = "Assign at least one role.";
    return errs;
  };

  // ── Submit ───────────────────────────────────────────────────────────────────

  const handleSubmit = async (e) => {


    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const data = {
        fullName: form.fullName,
        email: form.email,
        bio: form.bio,
        phoneNo: form.phoneNo,
        roleId: roleToAdd,
        role: roleToAdd,
        dashboardAccess
      };

          console.log("in handle Submitttt",data)


      if (!isEditMode) {
        data.password = form.password;
      } else if (form.password) {
        data.password = form.password;
      }
      if (isEditMode && onSuccess) {
        // Call onSuccess for edit mode
      onSuccess(data);

      } else if (!isEditMode && onLoginRedirect) {
        // Call onLoginRedirect for create mode
        onLoginRedirect(data);
      }

      showToast(isEditMode ? "Member updated successfully!" : "User created successfully!", "success");
    } catch (err) {
      console.log(err?.message || "Something went wrong.", "error");
    } finally {
      setLoading(false);
    }
  };

  // ── Render ───────────────────────────────────────────────────────────────────
  console.log("rolesDataa",rolesData) 
  console.log("forma",form,roleToAdd)




  // -----------------> it is only for members page there is another component down 
  if(fromMembers){
    return(
        <div className="popup-overlay">
            <div className="popup-form" role="dialog" aria-modal="true" aria-labelledby="formTitle">
              <form className="registration-form" onSubmit={handleSubmit} noValidate>

              {/* Header */}
              <div className="popup-header">
                <div>
                  <p className="popup-header-sub">Admin Panel</p>
                  <h2 id="formTitle">{isEditMode ? "Edit Member Role" : "Create New User"}</h2>
                </div>
                <button className="close-btn" onClick={onClose} aria-label="Close">×</button>
              </div>
            <RoleSelector 
            rolesData={rolesData} 
            isEditMode={isEditMode} 
            onClose={onClose} 
            handleSubmit={handleSubmit} 
            errors={errors}
            setRoleToAdd={setRoleToAdd}
            roleToAdd={roleToAdd}
            />
             {/* ── Actions ── */}
            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-submit" disabled={isCreateUserLoading || loading}>
                {isCreateUserLoading || loading ? (
                  isEditMode ? "Updating…" : "Creating…"
                ) : (
                  isEditMode ? "Update Member →" : "Create User →"
                )}
              </button>
            </div>
            </form>
  </div>
  </div>
  )
  }


  return (
    <>


      <div className="popup-overlay">
        <div className="popup-form" role="dialog" aria-modal="true" aria-labelledby="formTitle">

          {/* Header */}
          <div className="popup-header">
            <div>
              <p className="popup-header-sub">Admin Panel</p>
              <h2 id="formTitle">{isEditMode ? "Edit Member Role" : "Create New User"}</h2>
            </div>
            <button className="close-btn" onClick={onClose} aria-label="Close">×</button>
          </div>

          {/* Form */}
          <form className="registration-form" onSubmit={handleSubmit} noValidate>

            {/* ── Personal Info ── */}
            <div className="form-row">
              <SectionDivider label="Personal Info" />

              <div className="form-group full-width">
                <label htmlFor="fullName">Full Name <span className="req">*</span></label>
                <input
                  id="fullName" name="fullName" type="text"
                  placeholder="e.g. Jane Doe"
                  value={form.fullName} onChange={handleChange}
                  className={errors.fullName ? "has-error" : ""}
                  autoComplete="name"
                />
                <ErrorMsg msg={errors.fullName} />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address <span className="req">*</span></label>
                <input
                  id="email" name="email" type="email"
                  placeholder="jane@example.com"
                  value={form.email} onChange={handleChange}
                  className={errors.email ? "has-error" : ""}
                  autoComplete="email"
                />
                <ErrorMsg msg={errors.email} />
              </div>

              <div className="form-group">
                <label htmlFor="phoneNo">Phone Number <span className="req">*</span></label>
                <input
                  id="phoneNo" name="phoneNo" type="tel"
                  placeholder="+1 555 000 0000"
                  value={form.phoneNo} onChange={handleChange}
                  className={errors.phoneNo ? "has-error" : ""}
                  autoComplete="tel"
                />
                <ErrorMsg msg={errors.phoneNo} />
              </div>
            </div>

            {/* ── Security ── */}
            {!isEditMode && (
              <div className="form-row">
                <SectionDivider label="Security" />

                <div className="form-group full-width">
                  <label htmlFor="password">Password <span className="req">*</span></label>
                  <div className="input-wrapper">
                    <input
                      id="password" name="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Min. 8 characters"
                      value={form.password} onChange={handleChange}
                      className={errors.password ? "has-error" : ""}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowPassword(s => !s)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                  <ErrorMsg msg={errors.password} />
                </div>
              </div>
            )}

            {/* ── Profile ── */}
            <div className="form-row">
              <SectionDivider label="Profile" />

              <div className="form-group full-width">
                <label htmlFor="bio">Bio</label>
                <textarea
                  id="bio" name="bio"
                  placeholder="Short description about this user…"
                  value={form.bio} onChange={handleChange}
                />
              </div>
            </div>

            {/* ── Roles ── */}
            <RoleSelector 
            rolesData={rolesData} 
            isEditMode={isEditMode} 
            onClose={onClose} 
            handleSubmit={handleSubmit} 
            errors={errors}
            setRoleToAdd={setRoleToAdd}
            roleToAdd={roleToAdd}
            />
             {!isEditMode&&<div className="dashboard-toggle-row">
                  <div className="dashboard-toggle-info">
                    <span className="dashboard-toggle-label">Dashboard Access</span>
                    <span className="dashboard-toggle-sub">
                      Redirects to{" "}
                      <strong>
                        {dashboardAccess === "admin" ? "Admin Dashboard" : "Members Dashboard"}
                      </strong>
                    </span>
                  </div>

                  <div
                    className="toggle-track"
                    role="switch"
                    aria-checked={dashboardAccess === "admin"}
                    aria-label="Dashboard access toggle"
                    onClick={() => setDashboardAccess(d => d === "admin" ? "member" : "admin")}
                  >
                    <div className={`toggle-pill ${dashboardAccess === "member" ? "right" : ""}`} />
                    <span className={`toggle-option ${dashboardAccess === "admin" ? "active" : "inactive"}`}>
                      Admin
                    </span>
                    <span className={`toggle-option ${dashboardAccess === "member" ? "active" : "inactive"}`}>
                      Members
                    </span>
                  </div>
                </div>}

            {/* ── Payment Status ── */}
            {/* <div className="form-row">
              <SectionDivider label="Payment" />

              <div className="form-group full-width">
                <label>Payment Status</label>
                <div className="payment-badge">
                  <div className="badge-dot" />
                  SPECIAL — Auto-assigned
                </div>
              </div>
            </div> */}

            {/* ── Actions ── */}
            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn-submit" disabled={isCreateUserLoading || loading}>
                {isCreateUserLoading || loading ? (
                  isEditMode ? "Updating…" : "Creating…"
                ) : (
                  isEditMode ? "Update Member →" : "Create User →"
                )}
              </button>
            </div>

            {/* <div className="login-link">
              <p>
                Already have an account?{" "}
                <button type="button" className="btn-logins" onClick={onLoginRedirect}>
                  Sign in
                </button>
              </p>
            </div> */}
          </form>
        </div>
      </div>
    </>
  );
}
