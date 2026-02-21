import { useState } from "react";
import { ErrorMsg } from "../../../helpers/ErrorMsg";
import { SectionDivider } from "../../../helpers/SectionDivider";


export function RoleSelector({rolesData,isEditMode,onClose,handleSubmit,errors,setRoleToAdd,roleToAdd}){

      const [rolesFocused, setRolesFocused] = useState(false);
        console.log("roledddsataa",rolesData,roleToAdd)
        return (
        
                <div className="form-row">
                  <SectionDivider label="Roles & Access" />
    
                  <div className="form-group full-width">
                    <label>Assigned Roles <span className="req">*</span></label>
    
                    <div
                      className={`roles-box ${rolesFocused ? "focused" : ""} ${errors?.roles ? "has-error" : ""}`}
                      onFocus={() => setRolesFocused(true)}
                      onBlur={() => setRolesFocused(false)}
                    >
                      <div className="roles-box-label">Current Roles</div>
    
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
    
                  </div>
                </div>
    
    
              
               
    
        )
      }
    
