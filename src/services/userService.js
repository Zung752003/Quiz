import { get, post } from "../utils/request";

export const login = async (email, password) => {
  const result = await get(`users?email=${email}&password=${password}`);
  return result;
};

export const register = async (options) => {
  const result = await post(`users`, options);
  return result;
};

export const checkExits = async (key, value) => {
  const result = await get(`users?${key}=${value}`);
  return result;
};

// export const createProduct = async (options) => {
//     const result = await post("products", options)
//     return result;
// }

// export const deleteProduct = async (id) => {
//     const result = await del(`products/${id}`)
//     return result;
// }

// export const editProduct = async (id, options) => {
//     const result = await patch(`products/${id}`, options)
//     return result;
// }
