import React, { createContext, useContext, useState } from 'react';

const RoleContext = createContext(null);

export const ROLES = {
  ADMIN: 'admin',
  CLIENT: 'client',
};

export function RoleProvider({ children }) {
  const [role, setRole] = useState(ROLES.ADMIN);

  const isAdmin  = role === ROLES.ADMIN;
  const isClient = role === ROLES.CLIENT;

  return (
    <RoleContext.Provider value={{ role, setRole, isAdmin, isClient }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error('useRole must be used inside RoleProvider');
  return ctx;
}

/** Render children only when role matches */
export function RoleGate({ allow, children, fallback = null }) {
  const { role } = useRole();
  const roles = Array.isArray(allow) ? allow : [allow];
  return roles.includes(role) ? children : fallback;
}
