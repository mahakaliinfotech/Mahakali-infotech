// Kept in its own zero-dependency file so middleware.js (Edge runtime) can
// import just the cookie name without pulling in bcryptjs/jsonwebtoken,
// which are Node-only and unsupported on Edge.
export const SESSION_COOKIE = 'mi_admin_session';
