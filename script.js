const navItems = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");

const balanceText = document.getElementById("balanceText");
const cfaText = document.getElementById("cfaText");
const rewardBalance = document.getElementById("rewardBalance");
const transactionHistory = document.getElementById("transactionHistory");
const rewardCountdown = document.getElementById("rewardCountdown");

let mainBalance = 0;
let rewardAmount = 0;
let visible = true;
let currentStream = null;

let transactions = JSON.parse(localStorage.getItem("bccTransactions") || "[]");
let missionStats = JSON.parse(localStorage.getItem("bccMissionStats") || '{"validated":0,"pending":0,"rejected":0,"earned":0}');
let userSecurity = JSON.parse(localStorage.getItem("bccUserSecurity") || '{"pin":"","email":"","password":""}');
let adminDailyContent = JSON.parse(localStorage.getItem("bccAdminDailyContent") || '{"text":"Mission du jour bientot disponible","image":""}');

/* NAVIGATION */

navItems.forEach(btn=>{
btn.addEventListener("click",()=>{

pages.forEach(page=>{
page.classList.remove("active-page");
});

navItems.forEach(nav=>{
nav.classList.remove("active-nav");
});

const pageId = btn.getAttribute("data-page");

document
.getElementById(pageId)
.classList.add("active-page");

btn.classList.add("active-nav");

});
});

/* UPDATE BALANCE */

function updateBalance(){
if(visible){
balanceText.innerText = mainBalance;
cfaText.innerText = `≈ ${mainBalance} FCFA`;
}else{
balanceText.innerText = "••••";
cfaText.innerText = "≈ ••••";
}
}

function saveTransactions(){
localStorage.setItem("bccTransactions",JSON.stringify(transactions));
}

function renderTransactions(){
if(!transactionHistory){
return;
}

if(transactions.length === 0){
transactionHistory.innerHTML = "";
return;
}

transactionHistory.innerHTML =
transactions.map(item=>`
<div class="history-item">
<strong>${item.name}</strong>
<span>Montant : ${item.amount} BCC</span>
<span>Frais : ${item.fees} BCC</span>
<span>${item.date} - ${item.time}</span>
</div>
`).join("");
}

function saveMissionStats(){
localStorage.setItem("bccMissionStats",JSON.stringify(missionStats));
}

function renderMissionStats(){
const validated = document.getElementById("missionValidated");
const pending = document.getElementById("missionPending");
const rejected = document.getElementById("missionRejected");
const earned = document.getElementById("missionEarned");

if(!validated){
return;
}

validated.innerText = missionStats.validated;
pending.innerText = missionStats.pending;
rejected.innerText = missionStats.rejected;
earned.innerText = missionStats.earned;
}

function saveUserSecurity(){
localStorage.setItem("bccUserSecurity",JSON.stringify(userSecurity));
}

/* BALANCE SHOW */

const toggleBalance =
document.getElementById("toggleBalance");

toggleBalance.addEventListener("click",()=>{
visible = !visible;

if(visible){
toggleBalance.innerHTML =
'<i class="fa-regular fa-eye"></i>';
}else{
toggleBalance.innerHTML =
'<i class="fa-regular fa-eye-slash"></i>';
}

updateBalance();
});

/* DARK MODE */

const themeToggle =
document.getElementById("themeToggle");

themeToggle.addEventListener("click",()=>{
document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){
themeToggle.innerHTML =
'<i class="fa-solid fa-sun"></i>';
}else{
themeToggle.innerHTML =
'<i class="fa-solid fa-moon"></i>';
}
});

/* XP */

let xp = 0;

document
.getElementById("xpFill")
.style.width = xp + "%";

document
.getElementById("levelPercent")
.innerText = xp + "%";

/* MODAL */

const modal =
document.getElementById("mainModal");

const modalContent =
document.getElementById("modalContent");

function openModal(content){
modal.style.display = "flex";
modalContent.innerHTML = content;
}

function stopCamera(){
if(currentStream){
currentStream
.getTracks()
.forEach(track=>track.stop());

currentStream = null;
}
}

function closeModal(){
modal.style.display = "none";
stopCamera();
}

window.closeModal = closeModal;

window.addEventListener("click",(e)=>{
if(e.target === modal){
closeModal();
}
});

/* COPY REFERRAL */

const copyBtn =
document.getElementById("copyReferral");

copyBtn.addEventListener("click",()=>{
const input =
document.querySelector(".referral-box input");

navigator.clipboard.writeText(input.value);

copyBtn.innerText =
"Lien copie";

setTimeout(()=>{
copyBtn.innerText =
"Copier le lien";
},2000);
});

/* COPY REFERRAL SETTINGS */

document
.getElementById("copyReferral2")
.addEventListener("click",()=>{

navigator.clipboard.writeText(
"https://bccfuture.com/ref/BCC20458"
);

openModal(`
<h2>
Lien copie
</h2>

<p style="margin-top:15px">
Votre lien de parrainage a ete copie.
</p>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);
});

/* MISSIONS */

document
.querySelectorAll(".mission-btn")
.forEach(btn=>{

btn.addEventListener("click",()=>{

openModal(`
<h2>
${btn.innerText}
</h2>

<p style="margin-top:10px">
Gain : 0 BCC
</p>

<p style="margin-top:10px">
Duree : 0 min
</p>

<p style="margin-top:10px">
Conditions : mission admin
</p>

<button class="main-btn"
id="startMissionBtn"
style="width:100%;margin-top:20px">
COMMENCER
</button>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);

setTimeout(()=>{
const startMissionBtn =
document.getElementById("startMissionBtn");

if(startMissionBtn){
startMissionBtn.addEventListener("click",()=>{
missionStats.pending += 1;
saveMissionStats();
renderMissionStats();

openModal(`
<h2>Mission envoyee</h2>

<p style="margin-top:15px">
Votre mission est maintenant en attente de validation.
</p>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);
});
}
},100);

});
});

/* SEND */

document
.getElementById("sendBtn")
.addEventListener("click",()=>{

openModal(`
<h2>
Envoyer BCC
</h2>

<input id="sendName"
placeholder="Nom du destinataire">

<input id="sendId"
placeholder="ID BCC destinataire">

<input id="sendAmount"
type="number"
placeholder="Montant BCC">

<p style="margin-top:15px">
Frais : 1%
</p>

<button class="main-btn"
id="confirmSendBtn"
style="width:100%;margin-top:20px">
Confirmer
</button>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);

setTimeout(()=>{
const confirmBtn =
document.getElementById("confirmSendBtn");

confirmBtn.addEventListener("click",()=>{

const amount =
parseFloat(
document.getElementById("sendAmount").value
);

const recipientName =
document.getElementById("sendName").value.trim() || "Destinataire";

if(!amount || amount <= 0){
alert("Montant invalide");
return;
}

if(amount > mainBalance){
alert("Solde insuffisant");
return;
}

const fees = amount * 0.01;
const now = new Date();

mainBalance =
mainBalance - amount - fees;

if(mainBalance < 0){
mainBalance = 0;
}

updateBalance();

transactions.unshift({
name: recipientName,
amount: amount.toFixed(2),
fees: fees.toFixed(2),
date: now.toLocaleDateString("fr-FR"),
time: now.toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})
});

saveTransactions();
renderTransactions();

openModal(`
<h2>
Transfert effectue
</h2>

<p style="margin-top:15px">
Montant envoye : ${amount} BCC
</p>

<p style="margin-top:10px">
Frais : ${fees.toFixed(2)} BCC
</p>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);
});
},100);
});

/* RECEIVE */

document
.getElementById("receiveBtn")
.addEventListener("click",()=>{

openModal(`
<h2>
Recevoir
</h2>

<div class="receive-id-box">
BCC20458
</div>

<button class="main-btn"
id="copyIdBtn"
style="width:100%;margin-top:20px">
Copier ID
</button>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);

setTimeout(()=>{
document
.getElementById("copyIdBtn")
.addEventListener("click",()=>{

navigator.clipboard.writeText(
"BCC20458"
);

alert("ID copie");
});
},100);
});

/* SCANNER */

document
.getElementById("scanBtn")
.addEventListener("click",
async()=>{

try{
const stream =
await navigator
.mediaDevices
.getUserMedia({
video:{
facingMode:"environment"
}
});

currentStream = stream;

openModal(`
<h2>
Scanner QR
</h2>

<video
id="scannerVideo"
autoplay
playsinline
style="
width:100%;
height:260px;
border-radius:20px;
margin-top:20px;
background:black;
object-fit:cover;
">
</video>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);

const video =
document.getElementById("scannerVideo");

video.srcObject = stream;

}catch(error){
alert(
"Acces camera refuse"
);
}
});

/* CONVERT */

document
.getElementById("convertBtn")
.addEventListener("click",()=>{

openModal(`
<h2>
Convertir
</h2>

<select>
<option>Wave</option>
<option>Orange Money</option>
<option>MTN Money</option>
<option>Moov Money</option>
</select>

<input placeholder="Numero mobile money">

<input type="number"
placeholder="Montant">

<button class="main-btn"
style="width:100%;margin-top:20px">
Valider
</button>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);
});

/* NOTIFICATION */

document
.querySelector(".notif-btn")
.addEventListener("click",()=>{

openModal(`
<h2>
Notifications
</h2>

<p style="margin-top:15px">
Aucune notification admin
</p>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);
});

/* MISSION DAY */

document
.querySelector(".center-btn")
.addEventListener("click",()=>{

const isAdmin =
new URLSearchParams(window.location.search).get("admin") === "1";

openModal(`
<h2>
Mission du jour
</h2>

${adminDailyContent.image ? `
<img class="admin-content-image"
src="${adminDailyContent.image}"
alt="Contenu admin">
` : ""}

<p style="margin-top:15px">
${adminDailyContent.text || "Mission du jour bientot disponible"}
</p>

${isAdmin ? `
<div class="admin-editor">
<input id="adminDailyText"
placeholder="Texte admin"
value="${adminDailyContent.text || ""}">

<input id="adminDailyImage"
placeholder="Lien image admin"
value="${adminDailyContent.image || ""}">

<button class="main-btn"
id="saveAdminDailyBtn"
style="width:100%;margin-top:15px">
Enregistrer
</button>
</div>
` : ""}

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);

setTimeout(()=>{
const saveAdminDailyBtn =
document.getElementById("saveAdminDailyBtn");

if(saveAdminDailyBtn){
saveAdminDailyBtn.addEventListener("click",()=>{
adminDailyContent = {
text: document.getElementById("adminDailyText").value.trim(),
image: document.getElementById("adminDailyImage").value.trim()
};

localStorage.setItem("bccAdminDailyContent",JSON.stringify(adminDailyContent));

alert("Contenu admin enregistre");
});
}
},100);
});

/* SCRATCH CARD */

function getTomorrowTimestamp(){
const tomorrow = new Date();
tomorrow.setHours(24,0,0,0);
return tomorrow.getTime();
}

function updateRewardCountdown(){
const scratchCard = document.getElementById("scratchCard");
const nextScratch = Number(localStorage.getItem("bccNextScratch") || "0");
const remaining = nextScratch - Date.now();

if(remaining <= 0){
if(rewardCountdown){
rewardCountdown.innerText = "";
}

scratchCard.classList.remove("scratched");
scratchCard.innerHTML = `
<div class="gift-card-face">
<span class="gift-label">BABY CASH COIN</span>
<strong>CARTE CADEAU PREMIUM</strong>
<small>Gratte pour gagner des BCC</small>
</div>
`;

return;
}

const hours = Math.floor(remaining / 3600000);
const minutes = Math.floor((remaining % 3600000) / 60000);
const seconds = Math.floor((remaining % 60000) / 1000);

if(rewardCountdown){
rewardCountdown.innerText =
`Reviens demain - ${hours}h ${minutes}m ${seconds}s`;
}

scratchCard.classList.add("scratched");
scratchCard.innerHTML = `
<div class="gift-card-face">
<span class="gift-label">BABY CASH COIN</span>
<strong>Deja grattee</strong>
<small>Reviens demain</small>
</div>
`;
}

document
.getElementById("scratchCard")
.addEventListener("click",()=>{

const nextScratch =
Number(localStorage.getItem("bccNextScratch") || "0");

if(nextScratch > Date.now()){
updateRewardCountdown();
return;
}

const gains =
[10,25,50,100];

const gain =
gains[
Math.floor(
Math.random()*gains.length
)
];

rewardAmount += gain;

rewardBalance.innerText =
rewardAmount + " BCC";

document
.getElementById("scratchCard")
.innerHTML =
`<div class="gift-card-face win">
<span class="gift-label">BABY CASH COIN</span>
<strong>${gain} BCC GAGNES</strong>
<small>Reviens demain</small>
</div>`;

localStorage.setItem("bccNextScratch",getTomorrowTimestamp());
updateRewardCountdown();
});

/* TRANSFER REWARD */

document
.getElementById("transferRewardBtn")
.addEventListener("click",()=>{

if(rewardAmount <= 0){
alert("Aucune recompense");
return;
}

mainBalance += rewardAmount;

rewardAmount = 0;

rewardBalance.innerText =
"0 BCC";

updateBalance();

openModal(`
<h2>
Recompenses transferees
</h2>

<p style="margin-top:15px">
Le solde principal a ete mis a jour.
</p>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);
});

/* USER SECURITY */

document
.getElementById("changePinBtn")
.addEventListener("click",()=>{

openModal(`
<h2>Modifier PIN</h2>

<input id="newPin"
type="password"
maxlength="6"
placeholder="Nouveau PIN">

<button class="main-btn"
id="savePinBtn"
style="width:100%;margin-top:20px">
Enregistrer
</button>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);

setTimeout(()=>{
document
.getElementById("savePinBtn")
.addEventListener("click",()=>{

const newPin =
document.getElementById("newPin").value.trim();

if(newPin.length < 4){
alert("PIN trop court");
return;
}

userSecurity.pin = newPin;
saveUserSecurity();

alert("PIN modifie");
closeModal();
});
},100);
});

document
.getElementById("changeEmailBtn")
.addEventListener("click",()=>{

openModal(`
<h2>Modifier Email</h2>

<input id="newEmail"
type="email"
placeholder="Nouvel email">

<button class="main-btn"
id="saveEmailBtn"
style="width:100%;margin-top:20px">
Enregistrer
</button>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);

setTimeout(()=>{
document
.getElementById("saveEmailBtn")
.addEventListener("click",()=>{

const newEmail =
document.getElementById("newEmail").value.trim();

if(!newEmail.includes("@")){
alert("Email invalide");
return;
}

userSecurity.email = newEmail;
saveUserSecurity();

alert("Email modifie");
closeModal();
});
},100);
});

document
.getElementById("changePasswordBtn")
.addEventListener("click",()=>{

openModal(`
<h2>Changer Mot de Passe</h2>

<input id="newPassword"
type="password"
placeholder="Nouveau mot de passe">

<button class="main-btn"
id="savePasswordBtn"
style="width:100%;margin-top:20px">
Enregistrer
</button>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);

setTimeout(()=>{
document
.getElementById("savePasswordBtn")
.addEventListener("click",()=>{

const newPassword =
document.getElementById("newPassword").value;

if(newPassword.length < 6){
alert("Mot de passe trop court");
return;
}

userSecurity.password = newPassword;
saveUserSecurity();

alert("Mot de passe modifie");
closeModal();
});
},100);
});

document
.getElementById("logoutBtn")
.addEventListener("click",()=>{

openModal(`
<h2>Deconnecter</h2>

<p style="margin-top:15px">
Voulez-vous vraiment vous deconnecter ?
</p>

<div class="confirm-row">
<button class="main-btn"
id="confirmLogoutBtn">
Oui
</button>

<button class="close-btn"
onclick="closeModal()">
Non
</button>
</div>
`);

setTimeout(()=>{
document
.getElementById("confirmLogoutBtn")
.addEventListener("click",()=>{
closeModal();
alert("Deconnexion effectuee");
});
},100);
});

/* LEVELS */

document
.getElementById("levelBadge")
.addEventListener("click",()=>{

openModal(`
<h2>
Niveaux BCC
</h2>

<div style="
margin-top:20px;
display:flex;
flex-direction:column;
gap:12px;
">

<div class="badge">
Niveau 1 a 15 : BRONZE
</div>

<div class="badge">
Niveau 16 a 30 : SILVER
</div>

<div class="badge">
Niveau 31 a 45 : GOLD
</div>

<div class="badge">
Niveau 46 a 50 : PREMIUM
</div>

<div class="badge">
Niveau 51 a 60 : PRO
</div>

<div class="badge">
Niveau 65+ : SUPER PRO
</div>

</div>

<button class="close-btn"
onclick="closeModal()">
Fermer
</button>
`);
});

/* INIT */

updateBalance();
renderTransactions();
renderMissionStats();
updateRewardCountdown();
setInterval(updateRewardCountdown,1000);
