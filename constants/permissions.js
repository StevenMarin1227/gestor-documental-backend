const PERMISSIONS = Object.freeze({

    USERS: {
        VIEW: "users:view",
        CREATE: "users:create",
        UPDATE: "users:update",
        DELETE: "users:delete"
    },

    DOCUMENTS: {
        VIEW: "documents:view",
        CREATE: "documents:create",
        UPDATE: "documents:update",
        DELETE: "documents:delete",
        APPROVE: "documents:approve"
    }

});

export default PERMISSIONS;