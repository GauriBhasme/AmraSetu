//contains all logic to connect frontend to backend

async function generateAIResponse(msg){
    return axios.post('/api/chat',{msg});
}

generateRecommendationResponse()

moderateReview()

translateResponse()