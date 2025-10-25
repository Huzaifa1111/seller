import API from '../Baseurl';

export const loginUser = async (data) => {
  const response = await API.post(`/auth/login`, data);
  return response.data;
};

export const registerUser = async (data) => {
  try {
    const response = await API.post(`/auth/register`, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const forgetPassword = async (data) => {
  const response = await API.post(`/auth/forget-password`, data);
  return response.data;
};

export const verifyUserAccount = async (data) => {
  try {
    const response = await API.post(`/auth/verify-user-account`, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const changePassword = async (data) => {
  return await API.post(`/user/password-change`, data);
};

export const resetPassword = async (data) => {
  try {
    const response = await API.post(`auth/reset-password`, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const updateProfile = async (data) => {
  try {
    const response = await API.post(`user/profile-update`, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const uploadAvatar = async (data, type) => {
  try {
    const response = await API.post(`user/update-avatar`, data, {
      headers: {
        type: type,
      },
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const addStoreDetails = async (data) => {
  try {
    const response = await API.post(`user/add-store-details`, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getProfileDetails = async () => {
  const response = await API.get(`user/my-profile`);
  return response;
};

export const verifyStoreDetails = async (data) => {
  try {
    const response = await API.post(`user/verify-store-details`, data);
    return response;
  } catch (error) {
    console.log(error);
  }
};

export const getCountriesList = async () => {
  const response = await API.get(`countries`);
  return response;
};
