import { api } from "../../../config/api";
import { CREATE_INGREDIENT_CATEGORY_SUCCESS, CREATE_INGREDIENT_SUCCESS, GET_INGREDIENT_CATEGORY_SUCCESS, GET_INGREDIENTS, UPDATE_STOCK } from "./ActionType";




export const getIngredientsOfRestaurant = ({ jwt, id }) => {
    return async (dispatch) => {
        try {
            const response = await api.get(`/api/admin/ingredients/restaurant/${id}`, {
                headers: {
                    Authorization: `Bearer ${jwt}`,
                }
            });
            console.log("get all ingredients", response.data);
            dispatch({type: GET_INGREDIENTS, payload: response.data});
        } catch (error) {
            console.log("error", error);
        }
    }
};

export const createIngredient = ({ jwt, data }) => {
    return async (dispatch) => {
        try {
            const response = await api.post(`/api/admin/ingredients`, data, {
                headers: {
                    Authorization: `Bearer ${jwt}`,
                }
            });
            console.log("created ingredients", response.data);
            dispatch({type: CREATE_INGREDIENT_SUCCESS, payload: response.data});
        } catch (error) {
            console.log("error", error);
        }
    }
};

export const createIngredientCategory = ({ jwt, data }) => {
    return async (dispatch) => {
        try {
            const response = await api.post(`/api/admin/ingredients/category`, data, {
                headers: {
                    Authorization: `Bearer ${jwt}`,
                }
            });
            console.log("created ingredients category", response.data);
            dispatch({type: CREATE_INGREDIENT_CATEGORY_SUCCESS, payload: response.data});
        } catch (error) {
            console.log("error", error);
        }
    }   
};

export const getIngredientCategory = ({ jwt, id }) => {
    return async (dispatch) => {
        try {
            const response = await api.get(`/api/admin/ingredients/restaurant/${id}/category`, data, {
                headers: {
                    Authorization: `Bearer ${jwt}`,
                }
            });
            console.log("get ingredients category", response.data);
            dispatch({type: GET_INGREDIENT_CATEGORY_SUCCESS, payload: response.data});
        } catch (error) {
            console.log("error", error);
        }
    }   
};

export const updateStockOfIngredient = ({ jwt, id }) => {
    return async (dispatch) => {
        try {
            const {data} = await api.put(`/api/admin/ingredients/${id}/stock`, {}, {
                headers: {
                    Authorization: `Bearer ${jwt}`,
                }
            });
            dispatch({type: UPDATE_STOCK, payload: data});
            console.log("update ingredients stock", data);
        } catch (error) {
            console.log("error", error);
        }
    }   
};

