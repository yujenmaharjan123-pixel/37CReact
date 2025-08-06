import axios from "axios";
import { data } from "react-router";

const ApiFormData = axios.create({
    baseURL: 'http://localhost:5005',
    withCredentials: true,
    headers: {
        'Content-Type': 'multipart/form-data',
    },
});

const Api = axios.create({
    baseURL: 'http://localhost:5005',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
    },

});

export const CreateUserApi = (data) => 
    ApiFormData.post('/api/users/register', data);

export const LoginUserApi = (data) =>
    Api.post('/api/users/login', data);

export const CreateNoteApi = (data) =>
    Api.post('/api/notes/create', data);
export const UpdateNoteApi = (id, data) =>
    Api.put(`/api/notes/update/${id}`, data);
export const DeleteNoteApi = (id) =>
    Api.delete(`/api/notes/delete/${id}`);
export const GetAllNotesApi = () => 
    Api.get('/api/notes/all');
export const GetNoteByIdApi = (id) =>   
    Api.get(`/api/notes/${id}`);

