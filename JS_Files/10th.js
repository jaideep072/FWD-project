const tenthData = [
{type:"Book", name:"NCERT Mathematics", institute:"CBSE", location:"India"},
{type:"Book", name:"NCERT Science", institute:"CBSE", location:"India"},
{type:"Book", name:"General Knowledge", institute:"Arihant", location:"India"},
{type:"Book", name:"Objective Mathematics", institute:"RS Aggarwal", location:"India"},
{type:"Book", name:"Science Guide", institute:"MTG", location:"India"},

{type:"College", name:"Sri Chaitanya Junior College", institute:"Intermediate", location:"Hyderabad"},
{type:"College", name:"Narayana Junior College", institute:"Intermediate", location:"Vijayawada"},
{type:"College", name:"FIITJEE Junior College", institute:"Intermediate", location:"Delhi"},
{type:"College", name:"Aakash Institute", institute:"Intermediate", location:"Mumbai"},
{type:"College", name:"Government Junior College", institute:"Intermediate", location:"Visakhapatnam"},

{type:"Polytechnic", name:"Government Polytechnic", institute:"Diploma", location:"Bangalore"},
{type:"Polytechnic", name:"SV Government Polytechnic", institute:"Diploma", location:"Tirupati"},
{type:"Polytechnic", name:"Central Polytechnic College", institute:"Diploma", location:"Chennai"},

{type:"ITI", name:"ITI College", institute:"Technical", location:"Chennai"},
{type:"ITI", name:"Government ITI", institute:"Technical", location:"Hyderabad"},
{type:"ITI", name:"National Skill Training Institute", institute:"Technical", location:"Kolkata"}
];

const container = document.getElementById("container");
const input = document.getElementById("searchBox");

function displayTenth(list){
container.innerHTML="";
list.forEach(item=>{
const div=document.createElement("div");
div.className="card";
div.innerHTML=`
<h3>${item.name}</h3>
<p>${item.type}</p>
<span>${item.location}</span>
`;
container.appendChild(div);
});
}

input.oninput=()=>{
const keyword=input.value.toLowerCase();
const filtered=tenthData.filter(item=>
item.name.toLowerCase().includes(keyword) ||
item.type.toLowerCase().includes(keyword) ||
item.location.toLowerCase().includes(keyword)
);
displayTenth(filtered);
};

displayTenth(tenthData);
