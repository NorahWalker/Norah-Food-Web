import { api } from '../../Config/api';
import { 
    DELETE_CATEGORY_REQUEST,
    DELETE_CATEGORY_SUCCESS, 
    DELETE_CATEGORY_FAILURE 
} from './ActionType';

export const deleteCategory = ({ id, jwt }) => {
    return async (dispatch) => {
        dispatch({ type: DELETE_CATEGORY_REQUEST });
        try {
            await api.delete(`/api/admin/category/${id}`, {
                headers: {
                    Authorization: `Bearer ${jwt}`,
                }
            });
            dispatch({ type: DELETE_CATEGORY_SUCCESS, payload: id });
        } catch (error) {
            console.log("error", error);
            dispatch({ type: DELETE_CATEGORY_FAILURE, payload: error });
        }
    }
};
