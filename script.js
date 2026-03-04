const grid = document.querySelector(".grid")

const data = {
    "title": "New Product",
    "price": 10,
    "description": "A description",
    "categoryId": 1,
    "images": ['https://i.imgur.com/jVfoZnP.jpg']
  }
fetch("https://api.escuelajs.co/api/v1/products",{
    method:"POST",
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
})
.then(response =>response.json())
.then(data => console.log(data))




document.addEventListener("DOMContentLoaded",()=>{
    fetch("https://api.escuelajs.co/api/v1/products")
        .then(response => response.json())
        .then(data => {
            console.log(data)
            megjelenit(data)
        })
})

function megjelenit(data){
    data.forEach(element => {
        const div = document.createElement("div")
        const p = document.createElement("p")
        const img = document.createElement("img")
        const button = document.createElement("button")

        p.innerHTML = element.title
        img.src = element.images[0]
        button.innerText= "Törlés"
        button.id = element.id

        div.appendChild(p)
        div.appendChild(img)
        div.appendChild(button)
        div.className = "item"
        //div.classList.add("item"), div.setAttribute("class", "item")

        grid.appendChild(div)
    });
}

grid.addEventListener("click", (e)=>{
    console.log(e.target.tagName)
    if (e.target.tagName === "BUTTON"){
        let id = e.target.id
        fetch(`https://api.escuelajs.co/api/v1/products/${id}`,{
            method:"DELETE"
        })
        e.target.parentElement.remove()
    }
})