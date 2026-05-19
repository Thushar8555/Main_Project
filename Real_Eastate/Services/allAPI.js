import commonAPI from "./commonApi";
import { server_url } from "./server_Url";

// registerAPI
export const registerAPI = async (reqBody) => {
    return await commonAPI("POST", `${server_url}/register`, reqBody)
}

// loginAPI
export const loginAPI = async (reqBody) => {
    return await commonAPI("POST", `${server_url}/login`, reqBody)
}

// googleLoginAPI
export const googleLoginAPI = async (reqBody) => {
    return await commonAPI("POST", `${server_url}/google-login`, reqBody)
}

// addPropertyAPI
export const addPropertyAPI = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${server_url}/user/add-property`, reqBody, reqHeader)
}

// getHomePropertyAPI
export const getHomePropertyAPI = async () => {
     return await commonAPI( "GET", `${server_url}/home-property?time=${new Date().getTime()}`)

}

// getAllPropertyAPI
export const getAllPropertyAPI = async (reqHeader) => {

   return await commonAPI( "GET", `${server_url}/all-property?time=${Date.now()}`, "", reqHeader )

}

export const getAPropertyAPI = async (id) => {
    return await commonAPI("GET", `${server_url}/view-property/${id}`, "");
};


// deletePropertyAPI
export const deletePropertyAPI = async (id, reqHeader) => {
    return await commonAPI("DELETE", `${server_url}/delete-property/${id}`, {}, reqHeader);
}

export const updateProfileAPI = async (reqBody, reqHeader) => {
    return await commonAPI("PUT", `${server_url}/update-profile`, reqBody, reqHeader
    )
}


// Get pending properties for admin
export const getPendingPropertiesAPI = async (reqHeader) => {
    return await commonAPI("GET", `${server_url}/admin/pending-properties`, "", reqHeader);
};

// Approve or Reject a property
export const updatePropertyStatusAPI = async (id, reqBody, reqHeader) => {
    return await commonAPI("PUT", `${server_url}/admin/property-status/${id}`, reqBody, reqHeader);
};

export const getApprovedPropertiesAPI = async (reqHeader) => {
   return await commonAPI("GET",`${server_url}/admin/approved-properties`,"",reqHeader)
}

export const adminDeletePropertyAPI = async (id, reqHeader) => { 
    return await commonAPI("DELETE",`${server_url}/admin/delete-property/${id}`,{},reqHeader
   )
}