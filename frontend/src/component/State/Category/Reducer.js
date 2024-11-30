import { DELETE_CATEGORY_SUCCESS } from "./ActionType";

case DELETE_CATEGORY_SUCCESS:
    return {
        ...state,
        categories: state.categories.filter(item => item.id !== action.payload),
        loading: false
    };
