

import { useState } from "react";
import "./RegisterForm.css"
import { SectionDivider } from "../../../helpers/SectionDivider";
import { ErrorMsg } from "../../../helpers/ErrorMsg";
import { useFetchAllRoles } from "../../../api/hooks";


export default function RegistrationForm({ onClose, onLoginRedirect, onSuccess,isCreateUserLoading }) {


  const [form, setForm] = useState({
    fullName: "", email: "", password: "", bio: "", phoneNo: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [roleToAdd, setRoleToAdd] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [rolesFocused, setRolesFocused] = useState(false);
   const [dashboardAccess, setDashboardAccess] = useState("member");

  const{data:rolesData}=useFetchAllRoles()
  // ── Handlers ────────────────────────────────────────────────────────────────

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(e => ({ ...e, [name]: "" }));
  };

  const addRole = () => {
    if (!roleToAdd) return showToast("Select a role first.", "error");
    if (selectedRoles.includes(roleToAdd)) return showToast("Role already added.", "error");
    setSelectedRoles(r => [...r, roleToAdd]);
    setRoleToAdd("");
    if (errors.roles) setErrors(e => ({ ...e, roles: "" }));
  };

  const removeRole = (role) => setSelectedRoles(r => r.filter(x => x !== role));


  // ── Validation ───────────────────────────────────────────────────────────────

  const validate = () => {
    const errs = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2)
      errs.fullName = "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "Enter a valid email address.";
    if (!form.password || form.password.length < 8)
      errs.password = "Password must be at least 8 characters.";
    if (!form.phoneNo.trim() || form.phoneNo.trim().length < 7)
      errs.phoneNo = "Enter a valid phone number.";
    if (roleToAdd==="")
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
    onLoginRedirect({
        fullName: form.fullName,
        email: form.email,
        password: form.password,
        bio: form.bio,
        phoneNo: form.phoneNo,
        roleId: roleToAdd,
        dashboardAccess
      });

      showToast("User created successfully!", "success");

      // Redirect / callback after short delay
    } catch (err) {
      showToast(err?.message || "Something went wrong.", "error");
    } finally {
      setLoading(false);
    }
  };

  // ── Render ───────────────────────────────────────────────────────────────────
  console.log("rolesDataa",rolesData) 
  console.log("forma",form,roleToAdd)
  return (
    <>
      

      <div className="popup-overlay">
        <div className="popup-form" role="dialog" aria-modal="true" aria-labelledby="formTitle">

          {/* Header */}
          <div className="popup-header">
            <div>
              <p className="popup-header-sub">Admin Panel</p>
              <h2 id="formTitle">Create New User</h2>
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
            <div className="form-row">
              <SectionDivider label="Roles & Access" />

              <div className="form-group full-width">
                <label>Assigned Roles <span className="req">*</span></label>

                <div
                  className={`roles-box ${rolesFocused ? "focused" : ""} ${errors.roles ? "has-error" : ""}`}
                  onFocus={() => setRolesFocused(true)}
                  onBlur={() => setRolesFocused(false)}
                >
                  <div className="roles-box-label">Current Roles</div>

                  <div className="role-tags">
                    {selectedRoles.length === 0
                      ? <span className="role-empty">No roles added yet</span>
                      : selectedRoles.map(role => (
                          <span key={role} className="role-tag">
                            {role.charAt(0).toUpperCase() + role.slice(1)}
                            <button
                              type="button"
                              className="role-tag-remove"
                              onClick={() => removeRole(role)}
                              aria-label={`Remove ${role}`}
                            >×</button>
                          </span>
                        ))
                    }
                  </div>

                  <div className="role-add-row">
                    <select
                      className="role-select"
                      value={roleToAdd}
                      onChange={e => setRoleToAdd(e.target.value)}
                      aria-label="Select a role to add"
                    >
                      <option value="">— Select a role —</option>
                      {rolesData?.data?.data?.map(r => (
                        <option key={r._id} value={r._id}>
                          {r.roleName.charAt(0).toUpperCase() + r?.roleName?.slice(1)}
                        </option>
                      ))}
                    </select>
                    <button type="button" className="btn-add-role" >
                      + Add Role
                    </button>
                  </div>
                </div>

                <ErrorMsg msg={errors.roles} />
             

             <div className="dashboard-toggle-row">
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
                </div>

              </div>
            </div>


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
              <button type="submit" className="btn-submit" disabled={isCreateUserLoading}>
                {isCreateUserLoading ? "Creating…" : "Create User →"}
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
