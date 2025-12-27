"use client";

import {
    createContext,
    useContext,
    useState,
} from "react";
import { RequestExecutionPermissionsReturnType } from "@metamask/smart-accounts-kit/actions";

export type Permission = NonNullable<RequestExecutionPermissionsReturnType>[number];

interface PermissionContextType {
    permission: Permission | null;
    savePermission: (permission: Permission) => void;
    fetchPermission: () => Permission | null;
    removePermission: () => void;
}

export const PermissionContext = createContext<PermissionContextType>({
    permission: null,
    savePermission: () => { },
    fetchPermission: () => null,
    removePermission: () => { },
});

/**
 * Permission Provider manages granted ERC-7715 permissions.
 * 
 * For production use, permissions should be stored in a secure backend database,
 * not in client-side state. This implementation is for demonstration purposes.
 */
export const PermissionProvider = ({
    children,
}: {
    children: React.ReactNode;
}) => {
    const [permission, setPermission] = useState<Permission | null>(null);

    /**
     * Saves the granted permission to state.
     * In production, this should persist to a database.
     */
    const savePermission = (newPermission: Permission) => {
        setPermission(newPermission);
        console.log("✅ Permission saved:", {
            context: newPermission.context,
            signerMeta: newPermission.signerMeta,
        });
    };

    /**
     * Fetches the currently saved permission
     */
    const fetchPermission = () => {
        return permission;
    };

    /**
     * Removes the permission (revocation)
     */
    const removePermission = () => {
        setPermission(null);
        console.log("🗑️ Permission removed");
    };

    return (
        <PermissionContext.Provider
            value={{
                permission,
                savePermission,
                fetchPermission,
                removePermission,
            }}
        >
            {children}
        </PermissionContext.Provider>
    );
};

/**
 * Hook to access permission context
 */
export const usePermissions = () => {
    return useContext(PermissionContext);
};
