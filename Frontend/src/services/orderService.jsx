import api from './api';
export const createOrder=(data)=>api.post('/order',data);
export const getMyOrders=()=>api.get('/order/my');
export const getAllOrders=()=>api.get('/order/all');
export const updateOrder=(id,data)=>api.put(`/order/${id}`,data);