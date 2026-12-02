//Event Listeners
let authorLinks = document.querySelectorAll("a");
for (authorLink of authorLinks){
    authorLink.addEventListener("click", getAuthorInfo);
}

async function getAuthorInfo(){
    var myModal = new bootstrap.Modal(document.getElementById('authorModal'));
    myModal.show();
    let url = `/api/author/${this.id}`;
    let response = await fetch(url);
    let data = await response.json();
    //console.log(data);
    let authorInfo = document.querySelector("#authorInfo");
    authorInfo.innerHTML = `<h1> ${data[0].firstName} 
                                ${data[0].lastName} </h1>
                                <h2>${data[0].country}</h2>
                                <h3> Date of Birth: ${data[0].dob} - 
                                 Date of Death: ${data[0].dod} </h3>
                                <p> ${data[0].biography} </p>`;
    authorInfo.innerHTML += `<img src="${data[0].portrait}" width="200"><br>`;
}