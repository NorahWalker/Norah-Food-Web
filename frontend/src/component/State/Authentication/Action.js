import { api, API_URL } from "../../Config/api";
import { REGISTER_REQUEST, REGISTER_SUCCESS, REGISTER_FAILURE, LOGIN_REQUEST, LOGIN_SUCCESS, GET_USER_REQUEST, ADD_TO_FAVORITE_REQUEST, ADD_TO_FAVORITE_SUCCESS, LOGOUT, LOGIN_FAILURE, GET_USER_FAILURE, ADD_TO_FAVORITE_FAILURE, GET_USER_SUCCESS } from "./ActionType";
import axios from "axios";



export const registerUser = (reqData) => async (dispatch) => {
    dispatch({ type: REGISTER_REQUEST });
    try {
        const { data } = await axios.post(`${API_URL}/auth/signup`, reqData.userData);
        if (data.jwt) localStorage.setItem("jwt", data.jwt);
        if (data.role === "ROLE_RESTAURANT_OWNER") {
            reqData.navigate("/admin/restaurants");
        }

        else {
            reqData.navigate("/");
        }
        dispatch({ type: REGISTER_SUCCESS, payload: data.jwt });
        console.log("register success", data)

    } catch (error) {
        dispatch({ type: REGISTER_FAILURE, payload: error });
        console.log("Error", error);
    }
}

export const loginUser = (reqData) => async (dispatch) => {
    dispatch({ type: LOGIN_REQUEST });
    
    try {
        const response = await api.post(`/auth/signin`, reqData.userData);
        
        if (!response) {
            throw new Error('No response received from server');
        }

        const { data } = response;
        
        if (!data) {
            throw new Error('Invalid response data');
        }

        if (data.jwt) {
            localStorage.setItem("jwt", data.jwt);
            dispatch({ type: LOGIN_SUCCESS, payload: data.jwt });
            
            if (data.role === "ROLE_RESTAURANT_OWNER") {
                reqData.navigate("/admin/restaurants");
            } else {
                reqData.navigate("/");
            }
        } else {
            throw new Error('No JWT token received');
        }
    } catch (error) {
        console.error("Login error:", error);
        dispatch({ 
            type: LOGIN_FAILURE, 
            payload: error.response?.data?.message || error.message || 'Login failed'
        });
    }
};

export const getUser = (jwt) => async (dispatch) => {
    dispatch({ type: GET_USER_REQUEST });
    try {
        if (!jwt) {
            throw new Error('No JWT token provided');
        }

        const response = await api.get(`/api/users/profile`, {
            headers: {
                Authorization: `Bearer ${jwt}`
            }
        });

        if (!response) {
            throw new Error('No response from server');
        }

        const userData = response.data;
        
        // If user has favorites, fetch the full restaurant details for each
        if (userData.favourites && userData.favourites.length > 0) {
            const favoriteDetails = await Promise.all(
                userData.favourites.map(async (fav) => {
                    const restaurantResponse = await api.get(`/api/restaurants/${fav.id}`, {
                        headers: {
                            Authorization: `Bearer ${jwt}`
                        }
                    });
                    return restaurantResponse.data;
                })
            );
            userData.favourites = favoriteDetails;
        }

        dispatch({ type: GET_USER_SUCCESS, payload: userData });

    } catch (error) {
        console.log("Error", error);
        dispatch({ type: GET_USER_FAILURE, payload: error.message || 'Failed to get user data' });
    }
};

export const getUserAddress = (jwt) => async (dispatch) => {
    try {
        const { data } = await api.get(`/api/addresses/user`, {
            headers: {
                Authorization: `Bearer ${jwt}`
            }
        });
        dispatch({ type: "GET_USER_ADDRESS_SUCCESS", payload: data });
    } catch (error) {
        console.log("Error", error);
    }
};

export const addToFavorite = ({ jwt, restaurantId }) => async (dispatch) => {
    dispatch({ type: ADD_TO_FAVORITE_REQUEST });
    try {
        const { data } = await api.put(`/api/restaurants/${restaurantId}/add-favourites`, {}, {
            headers: {
                'Authorization': `Bearer ${jwt}`,
                'Content-Type': 'application/json'
            }
        });

        dispatch({ type: ADD_TO_FAVORITE_SUCCESS, payload: data });
        await dispatch(getUser(jwt));

    } catch (error) {
        console.error("Add to favorite error:", error);
        dispatch({ type: ADD_TO_FAVORITE_FAILURE, payload: error.message });
    }
};

export const logout = () => async (dispatch) => {
    localStorage.removeItem("jwt");
    dispatch({type: LOGOUT});
    dispatch({type: "LOGOUT"});
}