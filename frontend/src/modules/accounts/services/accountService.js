import api from '../../../config/axiosConfig';

const API_BASE = '/accounts';

/**
 * Get hierarchical chart of accounts tree
 * @returns {Promise} Tree structure with parent-child relationships
 */
export const getAccountTree = async () => {
  const response = await api.get(`${API_BASE}/tree`);
  return response.data.data || [];
};

/**
 * Get accounts list with filters
 * @param {Object} params - Query parameters (allowPosting, type, etc.)
 * @returns {Promise} Array of accounts
 */
export const getAccounts = async (params = {}) => {
  const response = await api.get(API_BASE, { params });
  return response.data.data || [];
};

/**
 * Get accounts by type
 * @param {String} type - Account type (asset, liability, equity, income, expense)
 * @returns {Promise} Array of accounts
 */
export const getAccountsByType = async (type) => {
  return getAccounts({ type });
};

/**
 * Get posting-level accounts only (leaf nodes that allow posting)
 * @returns {Promise} Array of posting accounts
 */
export const getPostingAccounts = async () => {
  return getAccounts({ allowPosting: true });
};

/**
 * Get single account by ID
 * @param {String} id - Account ID
 * @returns {Promise} Account object
 */
export const getAccountById = async (id) => {
  const response = await api.get(`${API_BASE}/${id}`);
  return response.data.data || null;
};

/**
 * Create new account
 * @param {Object} data - Account payload
 * @returns {Promise<Object>} Created account
 */
export const createAccount = async (data) => {
  const response = await api.post(API_BASE, data);
  return response.data.data || null;
};

/**
 * Update an account
 * @param {String} id - Account ID
 * @param {Object} data - Updated account payload
 * @returns {Promise<Object>} Updated account
 */
export const updateAccount = async (id, data) => {
  const response = await api.put(`${API_BASE}/${id}`, data);
  return response.data.data || null;
};

/**
 * Deactivate account
 * @param {String} id - Account ID
 * @returns {Promise<Object>} Deactivated account
 */
export const deactivateAccount = async (id) => {
  const response = await api.delete(`${API_BASE}/${id}`);
  return response.data.data || null;
};

/**
 * Get account types list
 * @returns {Promise<Array>} Account types
 */
export const getAccountTypes = async () => {
  const response = await api.get(`${API_BASE}/types/list`);
  return response.data.data || [];
};

export default {
  getAccountTree,
  getAccounts,
  getAccountsByType,
  getPostingAccounts,
  getAccountById,
  createAccount,
  updateAccount,
  deactivateAccount,
  getAccountTypes
};
