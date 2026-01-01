export const formatStarsNumber = n => {
    if(n > 1000) {
        return (n/=1000).toFixed(1)+"k";
    } else {
        return n.toString();
    }
}