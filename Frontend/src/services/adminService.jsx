import api from './api';
export const getInventory=()=>api.get('/inventory');
export const updateInventory=(data)=>api.post('/inventory',data);