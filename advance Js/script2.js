let container = document.getElementById("container")
async function getApi() {
    let responce =fetch("https://fakestoreapi.com/users")
    let data = await (await responce).json()
    sum=""
    data.forEach((elem)=>{
        sum+=`
           <div class="card">
        <h1>user:${elem.name.firstname} ${elem.name.lastname}</h1>
        <h4>Email:${elem.email}</h4>
        <h4>Phone:${elem.phone}</h4>
        <h4>add:${elem.address.city}</h4>
    </div>`
    container.innerHTML= sum;
    console.log(elem)
    })
}
getApi()


