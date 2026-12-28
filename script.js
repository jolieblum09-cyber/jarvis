const $ = (id) => document.getElementById(id);
const chat = $("chat");
const promptBox = $("prompt");
const statusLabel = $("status");
let recognition = null;

function updateClock(){
  const now = new Date();
  $("clock").textContent = now.toLocaleTimeString("de-DE");
  $("date").textContent = now.toLocaleDateString("de-DE",{weekday:"long",day:"2-digit",month:"long",year:"numeric"});
}
updateClock(); setInterval(updateClock,1000);

function addMessage(who, text){
  const item = document.createElement("article");
  item.className = `message ${who.toLowerCase()}`;
  const avatar = document.createElement("div"); avatar.className="avatar"; avatar.textContent=who==="JARVIS"?"J":"U";
  const content = document.createElement("div");
  const name = document.createElement("b"); name.textContent=who;
  const body = document.createElement("p"); body.textContent=text;
  content.append(name,body); item.append(avatar,content); chat.append(item); chat.scrollTop=chat.scrollHeight;
}
function speak(text){
  if(!$("speechToggle").checked || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang="de-DE"; utterance.rate=0.92; utterance.pitch=0.82;
  const voices = speechSynthesis.getVoices();
  const german = voices.filter(v=>v.lang.toLowerCase().startsWith("de"));
  const maleHints = /male| männ|hans|markus|stefan|daniel|google deutsch/i;
  const male = german.find(v=>maleHints.test(v.name));
  if(male) utterance.voice=male;
  else if(german.length) utterance.voice=german[0];
  speechSynthesis.speak(utterance);
}
function normalize(s){return s.toLowerCase().trim();}
function answer(raw){
  const q=normalize(raw);
  if(!q) return "Ich habe keine Nachricht erhalten.";
  if(/hilfe|was kannst du|befehle/.test(q))
    return "Ich kann die Uhrzeit und das Datum nennen, Google oder YouTube öffnen, eine Websuche starten und einfache Fragen zu meinen integrierten Funktionen beantworten. Für echtes freies KI-Wissen wäre ein sicherer KI-Backend-Dienst nötig.";
  if(/uhrzeit|wie spät|wie viel uhr/.test(q)) return `Es ist ${new Date().toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})} Uhr.`;
  if(/datum|welcher tag|heute für ein tag/.test(q)) return `Heute ist ${new Date().toLocaleDateString("de-DE",{weekday:"long",day:"2-digit",month:"long",year:"numeric"})}.`;
  if(/öffne youtube|youtube öffnen/.test(q)){window.open("https://www.youtube.com","_blank","noopener");return "Ich öffne YouTube in einem neuen Tab.";}
  if(/öffne google|google öffnen/.test(q)){window.open("https://www.google.com","_blank","noopener");return "Ich öffne Google in einem neuen Tab.";}
  let match=raw.match(/(?:suche nach|google nach|suche)\s+(.+)/i);
  if(match){window.open("https://www.google.com/search?q="+encodeURIComponent(match[1]),"_blank","noopener");return `Ich suche im Web nach ${match[1]}.`;}
  if(/wer bist du|dein name/.test(q)) return "Ich bin JARVIS, Ihre browserbasierte Assistenz. Ich laufe vollständig als statische Website auf GitHub Pages.";
  if(/danke/.test(q)) return "Sehr gerne. Ich stehe zu Ihren Diensten.";
  if(/hallo|guten tag|guten morgen|hey jarvis/.test(q)) return "Guten Tag. Alle Browser-Systeme sind bereit.";
  return "Diesen Befehl kenne ich noch nicht. Fragen Sie „Hilfe“, nennen Sie „Uhrzeit“ oder bitten Sie mich, etwas im Web zu suchen. Für offene KI-Unterhaltungen braucht diese reine GitHub-Pages-Version einen zusätzlichen sicheren KI-Dienst.";
}
function send(text){
  const value=(text ?? promptBox.value).trim(); if(!value) return;
  promptBox.value=""; addMessage("DU",value); statusLabel.textContent="VERARBEITE …";
  const reply=answer(value); addMessage("JARVIS",reply); speak(reply); statusLabel.textContent="SYSTEM ONLINE";
}
$("form").addEventListener("submit",e=>{e.preventDefault();send();});
document.querySelectorAll("[data-command]").forEach(b=>b.addEventListener("click",()=>send(b.dataset.command)));
$("clear").addEventListener("click",()=>{chat.replaceChildren();addMessage("JARVIS","Gesprächsverlauf gelöscht. Wie kann ich helfen?");});
$("mic").addEventListener("click",()=>{
  const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SpeechRecognition){addMessage("JARVIS","Spracherkennung wird in diesem Browser nicht unterstützt. Bitte verwende die aktuelle Version von Chrome oder Edge.");return;}
  if(recognition){recognition.stop();return;}
  recognition=new SpeechRecognition(); recognition.lang="de-DE"; recognition.interimResults=false; recognition.maxAlternatives=1;
  $("mic").classList.add("listening");$("mic").querySelector("span").textContent="ICH HÖRE ZU";statusLabel.textContent="HÖRE ZU …";
  recognition.onresult=e=>send(e.results[0][0].transcript);
  recognition.onerror=e=>addMessage("JARVIS",`Sprachfehler: ${e.error}. Bitte Mikrofonfreigabe prüfen.`);
  recognition.onend=()=>{$("mic").classList.remove("listening");$("mic").querySelector("span").textContent="SPRECHEN";statusLabel.textContent="SYSTEM ONLINE";recognition=null;};
  recognition.start();
});
if("speechSynthesis" in window) speechSynthesis.onvoiceschanged=()=>{};
