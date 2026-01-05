

export const formatStarsNumber = n => {
    if(n > 1000) {
        return (n/=1000).toFixed(1)+"k";
    } else {
        return n.toString();
    }
}

export const API_BASEURL = "http://172.28.254.136:5000/api/repositories";


