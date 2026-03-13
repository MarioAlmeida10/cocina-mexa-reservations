// REGISTRO

function register(){

let username = document.getElementById("username").value
let password = document.getElementById("password").value

if(username === "" || password === ""){

alert("Completa todos los campos")
return

}

let user = {

username:username,
password:password

}

localStorage.setItem("user", JSON.stringify(user))

alert("Usuario registrado correctamente")

window.location.href="login.html"

}



// LOGIN

function login(){

let username = document.getElementById("loginUser").value
let password = document.getElementById("loginPass").value

let savedUser = JSON.parse(localStorage.getItem("user"))

if(!savedUser){

alert("No hay usuario registrado")
return

}

if(username === savedUser.username && password === savedUser.password){

localStorage.setItem("logged","true")

window.location.href="dashboard.html"

}else{

alert("Usuario o contraseña incorrectos")

}

}



// PROTECCION DE RUTA

if(window.location.pathname.includes("dashboard.html")){

let logged = localStorage.getItem("logged")

if(logged !== "true"){

window.location.href="login.html"

}

}



// AGREGAR RESERVA

function addReservation(){

let name = document.getElementById("name").value
let date = document.getElementById("date").value
let time = document.getElementById("time").value

if(name === "" || date === "" || time === ""){

alert("Completa todos los campos")
return

}

let reservation = {

name:name,
date:date,
time:time

}

let reservations = JSON.parse(localStorage.getItem("reservations")) || []

reservations.push(reservation)

localStorage.setItem("reservations", JSON.stringify(reservations))

showReservations()

}



// MOSTRAR RESERVAS

function showReservations(){

let list = document.getElementById("list")

if(!list) return

list.innerHTML=""

let reservations = JSON.parse(localStorage.getItem("reservations")) || []

reservations.forEach((r,index)=>{

let li = document.createElement("li")

li.innerHTML = `
${r.name} - ${r.date} - ${r.time}
<button class="delete-btn" onclick="deleteReservation(${index})">X</button>
`

list.appendChild(li)

})

}

showReservations()



// ELIMINAR RESERVA

function deleteReservation(index){

let reservations = JSON.parse(localStorage.getItem("reservations"))

reservations.splice(index,1)

localStorage.setItem("reservations", JSON.stringify(reservations))

showReservations()

}



// LOGOUT

function logout(){

localStorage.removeItem("logged")

window.location.href="login.html"

}// REGISTRO

function register(){

let username = document.getElementById("username").value
let password = document.getElementById("password").value

if(username === "" || password === ""){

alert("Completa todos los campos")
return

}

let user = {

username:username,
password:password

}

localStorage.setItem("user", JSON.stringify(user))

alert("Usuario registrado correctamente")

window.location.href="login.html"

}



// LOGIN

function login(){

let username = document.getElementById("loginUser").value
let password = document.getElementById("loginPass").value

let savedUser = JSON.parse(localStorage.getItem("user"))

if(!savedUser){

alert("No hay usuario registrado")
return

}

if(username === savedUser.username && password === savedUser.password){

localStorage.setItem("logged","true")

window.location.href="dashboard.html"

}else{

alert("Usuario o contraseña incorrectos")

}

}



// PROTECCION DE RUTA

if(window.location.pathname.includes("dashboard.html")){

let logged = localStorage.getItem("logged")

if(logged !== "true"){

window.location.href="login.html"

}

}



// AGREGAR RESERVA

function addReservation(){

let name = document.getElementById("name").value
let date = document.getElementById("date").value
let time = document.getElementById("time").value

if(name === "" || date === "" || time === ""){

alert("Completa todos los campos")
return

}

let reservation = {

name:name,
date:date,
time:time

}

let reservations = JSON.parse(localStorage.getItem("reservations")) || []

reservations.push(reservation)

localStorage.setItem("reservations", JSON.stringify(reservations))

showReservations()

}



// MOSTRAR RESERVAS

function showReservations(){

let list = document.getElementById("list")

if(!list) return

list.innerHTML=""

let reservations = JSON.parse(localStorage.getItem("reservations")) || []

reservations.forEach((r,index)=>{

let li = document.createElement("li")

li.innerHTML = `
${r.name} - ${r.date} - ${r.time}
<button class="delete-btn" onclick="deleteReservation(${index})">X</button>
`

list.appendChild(li)

})

}

showReservations()



// ELIMINAR RESERVA

function deleteReservation(index){

let reservations = JSON.parse(localStorage.getItem("reservations"))

reservations.splice(index,1)

localStorage.setItem("reservations", JSON.stringify(reservations))

showReservations()

}



// LOGOUT

function logout(){

localStorage.removeItem("logged")

window.location.href="login.html"

}