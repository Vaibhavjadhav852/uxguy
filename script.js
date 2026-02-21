function selector(selector) {
    return document.querySelector(selector);
}

let cursor = selector(".cursor")


document.body.addEventListener("mousemove",(e)=>{
    console.log(e.clientX, e.clientY)
    cursor.style.top = e.clientY + "px"
    cursor.style.left = e.clientX + "px"
})