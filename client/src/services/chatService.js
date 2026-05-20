import axios from "axios";

<<<<<<< HEAD
async function generateAIResponse(msg){
    return axios.post('/api/chat',{msg});
}

generateRecommendationResponse()

moderateReview()

translateResponse()
=======
export const sendMsg = async (msg) => {
  return axios.post("/api/chat", { msg });
};
>>>>>>> 8809bc7 (auth)
