import { api } from "../../../config/api.js";
import { GET_RESTAURANT_ORDERS_FAILURE, GET_RESTAURANT_ORDERS_REQUEST, GET_RESTAURANT_ORDERS_SUCCESS, UPDATE_ORDER_STATUS_FAILURE, UPDATE_ORDER_STATUS_REQUEST, UPDATE_ORDER_STATUS_SUCCESS } from "./ActionType.js";



export const updateOrderStatus = ({ orderId, orderStatus, jwt }) => {
    return async (dispatch) => {
        try {
            dispatch({ type: UPDATE_ORDER_STATUS_REQUEST });

            const response = await api.put(`/api/admin/orders/${orderId}/${orderStatus}`, {}, {
                headers: {
                    Authorization: `Bearer ${jwt}`,
                }
            });

            const updatedOrder = response.data;

            console.log("updated Order", updatedOrder);

            dispatch({ type: UPDATE_ORDER_STATUS_SUCCESS, payload: updatedOrder });

        } catch (error) {
            console.log("error", error);
            dispatch({ type: UPDATE_ORDER_STATUS_FAILURE, error });
        }
    }

}

export const fetchRestaurantOrders = ({ restaurantId, jwt, orderStatus }) => {
    return async (dispatch) => {
        try {
            dispatch({ type: GET_RESTAURANT_ORDERS_REQUEST });

            const { data } = await api.get(`/api/admin/order/restaurant/${restaurantId}`, {
                params: {
                    order_status: orderStatus,
                },
                headers: {
                    Authorization: `Bearer ${jwt}`,
                }
            });

            const order = data;

            console.log("restaurant order---------", order);

            dispatch({ type: GET_RESTAURANT_ORDERS_SUCCESS, payload: order });

        } catch (error) {

            dispatch({ type: GET_RESTAURANT_ORDERS_FAILURE, error });
        }
    }

}
