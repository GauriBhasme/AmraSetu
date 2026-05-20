//contains all logic to connect frontend to backend

export const sendMsg = async (msg)=>{
    return axios.post('/api/chat',{msg});
}