const $ = id => document.getElementById(id);
let settings = {name:"", address:"formal", tone:"warm", language:"de-DE", speech:true};
try { settings = {...settings, ...JSON.parse(localStorage.getItem("jarvis-profile") || "{}")}; } catch {}
let recognition = null;
let listening = false;

function applySettings(){
  $("profileName").value = settings.name;
  $("addressStyle").value = settings.address;
  $("tone").value = settings.tone;
  $("language").value = settings.language;
  $("greetingName").textContent = settings.name ? `, ${settings.name}` : "";
  document.documentElement.lang = settings.language.startsWith("de") ? "de" : "en";
  $("subtitle").textContent = settings.language.startsWith("de") ? "Ich bin bereit. Womit kann ich Ihnen helfen?" : "I am ready. How may I help you?";
}
function addMessage(who, text){
  const el=document.createElement("div"); el.className=`message ${who}`;
  const speaker=document.createElement("span"); speaker.className="speaker"; speaker.textContent=who==="jarvis"?"JARVIS":"SIE";
  el.append(speaker,document.createTextNode(text)); $("messages").appendChild(el); $("messages").scrollTop=$("messages").scrollHeight;
}
function say(text){
  if(!settings.speech || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text); u.lang=settings.language;
  const voices=window.speechSynthesis.getVoices();
  const match=voices.find(v=>v.lang.toLowerCase().startsWith(settings.language.slice(0,2).toLowerCase()));
  if(match) u.voice=match;
  u.rate=.94; u.pitch=.88; window.speechSynthesis.speak(u);
}
function response(text){addMessage("jarvis",text);say(text)}
function localAnswer(raw){
  const t=raw.toLowerCase();
  const de=settings.language.startsWith("de");
  if(/^(hallo|hi|guten tag|guten morgen|hey jarvis)/i.test(t)) return de ? `Guten Tag${settings.name ? ", "+settings.name : ""}. Wie kann ich Ihnen helfen?` : `Hello${settings.name ? ", "+settings.name : ""}. How can I help?`;
  if(t.includes("uhrzeit")||t.includes("wie spät")||t.includes("time")) return de ? `Es ist ${new Date().toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})} Uhr.` : `It is ${new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"})}.`;
  if(t.includes("datum")||t.includes("welcher tag")||t.includes("date")) return de ? `Heute ist ${new Date().toLocaleDateString("de-DE",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}.` : `Today is ${new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}.`;
  if(t.includes("hilfe")||t.includes("help")) return de ? "Ich kann in dieser ersten Version einfache lokale Fragen zu Datum und Uhrzeit beantworten. Für komplexe Fragen wird später die sichere Online-KI verbunden." : "In this first version I can answer simple local questions about the date and time. A secure online AI will be connected later for complex questions.";
  return de ? "Ich habe verstanden, dass Sie etwas von mir möchten, aber in dieser Version kann ich die Anfrage noch nicht zuverlässig beantworten. Ich möchte nichts erfinden. Die vollständige KI wird in einem späteren Entwicklungsschritt angeschlossen." : "I understand that you need something, but this version cannot reliably answer that request yet. I don't want to make anything up. The full AI will be connected in a later development step.";
}
$("chatForm").addEventListener("submit",e=>{
  e.preventDefault(); const text=$("userInput").value.trim(); if(!text)return;
  addMessage("user",text); $("userInput").value=""; response(localAnswer(text));
});
$("saveProfile").addEventListener("click",()=>{
  settings.name=$("profileName").value.trim(); settings.address=$("addressStyle").value; settings.tone=$("tone").value; settings.language=$("language").value;
  localStorage.setItem("jarvis-profile",JSON.stringify(settings)); applySettings();
  response(settings.language.startsWith("de")?"Ihre persönlichen Einstellungen wurden in diesem Browser übernommen.":"Your personal settings have been applied in this browser.");
});
$("language").addEventListener("change",()=>{settings.language=$("language").value;applySettings();});
$("speakToggle").addEventListener("click",()=>{
  settings.speech=!settings.speech; $("speakToggle").textContent=settings.speech?"🔊 Sprachausgabe an":"🔇 Sprachausgabe aus"; $("speakToggle").setAttribute("aria-pressed",String(settings.speech));
});
function stopRecognition(){if(recognition){try{recognition.stop()}catch{}} listening=false;$("voiceBtn").textContent="🎙 Spracheingabe starten";$("listenState").textContent="BEREIT · Sprachaktivierung auf dieser Seite starten";}
$("voiceBtn").addEventListener("click",()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){response("Dieser Browser unterstützt hier keine Spracheingabe. Bitte verwenden Sie eine aktuelle Version von Chrome oder Edge.");return;}
  if(listening){stopRecognition();return;}
  recognition=new SR(); recognition.lang=settings.language; recognition.continuous=false; recognition.interimResults=false;
  recognition.onstart=()=>{listening=true;$("voiceBtn").textContent="■ Aufnahme beenden";$("listenState").textContent="ICH HÖRE ZU …";};
  recognition.onresult=e=>{const heard=e.results[0][0].transcript; addMessage("user",heard);response(localAnswer(heard));};
  recognition.onerror=e=>{response(e.error==="no-speech"?"Ich habe nichts gehört. Könnten Sie es bitte noch einmal versuchen?":"Die Spracheingabe hat gerade nicht funktioniert. Bitte versuchen Sie es erneut.");};
  recognition.onend=stopRecognition;
  try{recognition.start()}catch{response("Die Spracheingabe konnte nicht gestartet werden.");}
});
applySettings();
if("serviceWorker" in navigator && location.protocol.startsWith("http")) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
