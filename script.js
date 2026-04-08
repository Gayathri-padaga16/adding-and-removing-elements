var container=document.querySelector("#container")
var btn=document.querySelector("#btn")

var count=1

btn.addEventListener("click",()=>{
    let btnObj=document.createElement("button")
    btnObj.innerHTML="button-" +count


    btnObj.addEventListener("click",()=>{
        btnObj.remove()
    })  

    container.appendChild(btnObj)
    count+=1

})
