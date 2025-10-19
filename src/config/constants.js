const USER_ROLES = {
    ADMIN: "Admin",
    EMPLOYEE: "Employee",
};


const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    CONFLICT: 409,
    INTERNAL_SERVER_ERROR: 500,
};

const MESSAGES = {
    USER_CREATED: "User created successfully",
    LOGIN_SUCCESS: "Login successful",
    INVALID_CREDENTIALS: "Invalid credentials",
    TOKEN_REQUIRED: "Authorization token required",
    INVALID_TOKEN: "Invalid token",
    UNAUTHORIZED: "Unauthorized access",
    FORBIDDEN: "Access forbidden",
    USER_ALREADY_EXISTS: "User already exists with this email",

    VALIDATION_ERROR: "Validation error",
    REQUIRED_FIELD: "This field is required",
    INVALID_EMAIL: "Invalid email format",
    PASSWORD_LENGTH: "Password must be at least 6 characters",
    DUPLICATE_ENTRY: "Entry already exists",
    INVALID_ID: "Invalid ID format",

    SERVER_ERROR: "Internal server error",
    NOT_FOUND: "Resource not found",
};

module.exports = {
    USER_ROLES,
    HTTP_STATUS,
    MESSAGES,
};