import api from '../../api/axiosConfig'

const authApi = {
  register: (payload) => api.post('/user/register', payload),
  login: (payload) => api.post('/user/login', payload),
}

export default authApi
