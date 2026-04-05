let price=150
let count=0
let snack=0

function darkMode(){
document.body.classList.toggle("dark")
}

function searchMovie(){
let input=document.getElementById("search").value.toLowerCase()
document.querySelectorAll(".movie").forEach(m=>{
let text=m.innerText.toLowerCase()
m.style.display=text.includes(input)?"block":"none"
})
}

function selectMovie(name){
document.getElementById("moviename").innerText=name
createSeats()
}

function selectTime(btn){
document.querySelectorAll(".timing button")
.forEach(b=>b.classList.remove("active"))
btn.classList.add("active")
}

function createSeats(){
let c=document.getElementById("seats")
c.innerHTML=""
count=0
for(let i=0;i<32;i++){
let s=document.createElement("div")
s.classList.add("seat")
s.onclick=function(){
if(s.classList.contains("selected")){
s.classList.remove("selected")
count--
}else{
s.classList.add("selected")
count++
}
document.getElementById("count").innerText="Seats: "+count
document.getElementById("total").innerText="Total: ₹"+(count*price)
}
c.appendChild(s)
}
}
let pop=0
let pepsi=0
let snackTotal=0

function addPopcorn(){
pop++
snackTotal+=120
updateSnack()
}

function removePopcorn(){
if(pop>0){
pop--
snackTotal-=120
updateSnack()
}
}

function addPepsi(){
pepsi++
snackTotal+=60
updateSnack()
}

function removePepsi(){
if(pepsi>0){
pepsi--
snackTotal-=60
updateSnack()
}
}

function updateSnack(){
document.getElementById("popcount").innerText=pop
document.getElementById("pepsicount").innerText=pepsi
document.getElementById("snacktotal").innerText="Snacks Total: ₹"+snackTotal
}

function confirmBooking(){
if(count==0){
alert("Select seats")
}else{
alert("Booking Successful 🎉")
}
}