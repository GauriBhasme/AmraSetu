import axios from "axios";

// async function  (message){

// }
async function generateAIResponse(msg){
    console.log("Frontend chat Service hit");
    return axios.post('/api/chat',{msg});
}

generateRecommendationResponse()

moderateReview()

translateResponse()

