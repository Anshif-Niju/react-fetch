import axios from "axios"

function api(url){

  axios.create({
        baseUrl:(url)
    })


}
export default api