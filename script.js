const $ = id => document.getElementById(id);
const STORE = { profile: "jarvis-profile-v2", notes: "jarvis-notes-v1", tasks: "jarvis-tasks-v1" };
const defaults = { name: "", address: "formal", language: "de-DE", speech: true };
let settings = load(STORE.profile, defaults);
let notes = load(STORE.notes, []);
let tasks = load(STORE.tasks, []);
let recognition = null;
let listening = false;

function load(key, fallback) {
  try { const value = JSON.parse(localStorage.getItem(key)); return value ?? structuredClone(fallback); }
  catch { return structuredClone(fallback); }
}
function save(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { response("Der lokale Speicher ist nicht verfügbar oder voll."); return false; } }

function applySettings() {
  $("profileName").value = settings.name || "";
  $("addressStyle").value = settings.address || "formal";
  $("language").value = settings.language || "de-DE";
  $("speechEnabled").checked = settings.speech !== false;
  $("greetingName").textContent = settings.name ? `, ${settings.name}` : "";
  document.documentElement.lang = settings.language === "en-GB" ? "en" : "de";
  $("subtitle").textContent = settings.language === "en-GB" ? "I am ready. How may I assist you?" : "Ich bin bereit. Womit kann ich Ihnen helfen?";
  $("speakToggle").textContent = settings.speech ? "🔊 Sprachausgabe an" : "🔇 Sprachausgabe aus";
  $("speakToggle").setAttribute("aria-pressed", String(settings.speech));
}
function addMessage(who, text) {
  const el = document.createElement("div"); el.className = `message ${who}`;
  const speaker = document.createElement("span"); speaker.className = "speaker"; speaker.textContent = who === "jarvis" ? "JARVIS" : (settings.language === "en-GB" ? "YOU" : "SIE");
  el.append(speaker, document.createTextNode(text)); $("messages").appendChild(el); $("messages").scrollTop = $("messages").scrollHeight;
}
function say(text) {
  if (!settings.speech || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = settings.language;
  const voices = window.speechSynthesis.getVoices();
  const wanted = settings.language === "en-GB" ? "en-GB" : "de-DE";
  const voice = voices.find(v => v.lang === wanted) || voices.find(v => v.lang.toLowerCase().startsWith(wanted.slice(0,2)));
  if (voice) utterance.voice = voice;
  utterance.rate = .92; utterance.pitch = .9;
  window.speechSynthesis.speak(utterance);
}
function response(text) { addMessage("jarvis", text); say(text); }
function localAnswer(raw) {
  const t = raw.toLowerCase();
  const en = settings.language === "en-GB";
  const address = settings.address === "informal" ? (en ? " " : " ") : (en ? " " : " ");
  if (/^(hallo|hi|guten tag|guten morgen|hey jarvis|hello)/i.test(t))
    return en ? `Good day${settings.name ? ", " + settings.name : ""}. How may I assist?` : `Guten Tag${settings.name ? ", " + settings.name : ""}. Wie kann ich Ihnen helfen?`;
  if (t.includes("uhrzeit") || t.includes("wie spät") || t.includes("time"))
    return en ? `The time is ${new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})}.` : `Es ist ${new Date().toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"})} Uhr.`;
  if (t.includes("datum") || t.includes("welcher tag") || t.includes("date"))
    return en ? `Today is ${new Date().toLocaleDateString("en-GB",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}.` : `Heute ist ${new Date().toLocaleDateString("de-DE",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}.`;
  if (t.includes("notiz") || t.includes("gedächtnis"))
    return en ? `I currently have ${notes.length} local note(s) saved on this device.` : `Ich habe derzeit ${notes.length} lokale Notiz(en) auf diesem Gerät gespeichert.`;
  if (t.includes("aufgabe") || t.includes("task"))
    return en ? `There are ${tasks.filter(x => !x.done).length} open task(s) on this device.` : `Du hast ${tasks.filter(x => !x.done).length} offene Aufgabe(n) auf diesem Gerät.`;
  if (t.includes("hilfe") || t.includes("help"))
    return en ? "I can tell you the date and time and work with local notes and tasks. A full AI model is not connected yet." : "Ich kann Datum und Uhrzeit nennen sowie lokale Notizen und Aufgaben verwalten. Ein vollständiges KI-Modell ist noch nicht angeschlossen.";
  return en
    ? "I have received your message. This prototype does not yet include a full language model, so I cannot reliably answer that request."
    : "Ich habe deine Nachricht erhalten. Dieser Prototyp enthält noch kein vollständiges KI-Sprachmodell und kann diese Anfrage deshalb noch nicht zuverlässig beantworten.";
}
$("chatForm").addEventListener("submit", e => {
  e.preventDefault(); const text = $("userInput").value.trim(); if (!text) return;
  addMessage("user", text); $("userInput").value = ""; response(localAnswer(text));
});
$("saveProfile").addEventListener("click", () => {
  settings = { name: $("profileName").value.trim(), address: $("addressStyle").value, language: $("language").value, speech: $("speechEnabled").checked };
  if (save(STORE.profile, settings)) { applySettings(); response(settings.language === "en-GB" ? "Your local profile settings have been saved." : "Deine Profileinstellungen wurden lokal auf diesem Gerät gespeichert."); }
});
$("speakToggle").addEventListener("click", () => {
  settings.speech = !settings.speech; $("speechEnabled").checked = settings.speech; save(STORE.profile, settings); applySettings();
  if (!settings.speech && "speechSynthesis" in window) window.speechSynthesis.cancel();
});
$("clearChat").addEventListener("click", () => {
  $("messages").replaceChildren(); response(settings.language === "en-GB" ? "Conversation cleared." : "Das Gespräch wurde geleert.");
});

function renderNotes() {
  const list = $("notesList"); list.replaceChildren();
  if (!notes.length) { const li=document.createElement("li"); li.className="empty"; li.textContent="Noch keine Notizen gespeichert."; list.append(li); return; }
  notes.forEach(note => {
    const li=document.createElement("li"), row=document.createElement("div"), text=document.createElement("span"), actions=document.createElement("div"), del=document.createElement("button");
    row.className="item-row"; actions.className="item-actions"; text.textContent=note.text; del.className="danger"; del.textContent="Löschen"; del.type="button";
    del.addEventListener("click", async () => { if (await confirmAction("Diese Notiz wirklich löschen?")) { notes=notes.filter(n=>n.id!==note.id); save(STORE.notes,notes); renderNotes(); response("Die Notiz wurde gelöscht."); } });
    actions.append(del); row.append(text,actions); li.append(row); list.append(li);
  });
}
$("noteForm").addEventListener("submit", e => {
  e.preventDefault(); const text=$("noteInput").value.trim(); if(!text)return;
  notes.unshift({id:crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),text,createdAt:new Date().toISOString()});
  if(save(STORE.notes,notes)){ $("noteInput").value=""; renderNotes(); response("Die Notiz wurde lokal gespeichert."); }
});
function renderTasks() {
  const list=$("tasksList"); list.replaceChildren();
  if(!tasks.length){const li=document.createElement("li");li.className="empty";li.textContent="Noch keine Aufgaben vorhanden.";list.append(li);return;}
  tasks.forEach(task=>{
    const li=document.createElement("li"),row=document.createElement("div"),label=document.createElement("span"),actions=document.createElement("div"),toggle=document.createElement("button"),del=document.createElement("button");
    row.className="item-row";actions.className="item-actions";label.textContent=task.text;if(task.done)label.className="task-done";
    toggle.className="secondary";toggle.textContent=task.done?"Offen":"Erledigt";toggle.type="button";
    toggle.addEventListener("click",()=>{task.done=!task.done;save(STORE.tasks,tasks);renderTasks();});
    del.className="danger";del.textContent="Löschen";del.type="button";
    del.addEventListener("click",async()=>{if(await confirmAction("Diese Aufgabe wirklich löschen?")){tasks=tasks.filter(t=>t.id!==task.id);save(STORE.tasks,tasks);renderTasks();}});
    actions.append(toggle,del);row.append(label,actions);li.append(row);list.append(li);
  });
}
$("taskForm").addEventListener("submit",e=>{
  e.preventDefault();const text=$("taskInput").value.trim();if(!text)return;
  tasks.unshift({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),text,done:false,createdAt:new Date().toISOString()});
  if(save(STORE.tasks,tasks)){$("taskInput").value="";renderTasks();response("Die Aufgabe wurde lokal hinzugefügt.");}
});
function confirmAction(message) {
  const dialog=$("confirmDialog"); $("confirmText").textContent=message;
  if(typeof dialog.showModal==="function"){dialog.showModal();return new Promise(resolve=>dialog.addEventListener("close",()=>resolve(dialog.returnValue==="confirm"),{once:true}));}
  return Promise.resolve(window.confirm(message));
}
function stopRecognition() {
  if(recognition){try{recognition.stop();}catch{}}
  listening=false;$("voiceBtn").textContent="🎙 Spracheingabe starten";$("listenState").textContent="BEREIT · MIKROFON NICHT AKTIV";
}
$("voiceBtn").addEventListener("click",()=>{
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){response("Dieser Browser unterstützt keine passende Spracheingabe. Bitte verwenden Sie eine aktuelle Version von Chrome oder Edge.");return;}
  if(listening){stopRecognition();return;}
  recognition=new SR();recognition.lang=settings.language;recognition.continuous=false;recognition.interimResults=false;
  recognition.onstart=()=>{listening=true;$("voiceBtn").textContent="■ Aufnahme beenden";$("listenState").textContent="ICH HÖRE ZU …";};
  recognition.onresult=e=>{const heard=e.results[0][0].transcript;addMessage("user",heard);response(localAnswer(heard));};
  recognition.onerror=e=>response(e.error==="no-speech"?"Ich habe nichts gehört. Bitte versuchen Sie es erneut.":"Die Spracheingabe hat nicht funktioniert. Browser-Spracherkennung kann Internet benötigen.");
  recognition.onend=stopRecognition;
  try{recognition.start();}catch{response("Die Spracheingabe konnte nicht gestartet werden.");}
});
function updateConnection() {
  const online=navigator.onLine; $("modeLabel").textContent=online?"VERBUNDEN · LOKALE APP":"OFFLINE-MODUS";
  $("connectionDot").style.background=online?"#58d9a5":"#f2bd62";
  $("networkTitle").textContent=online?"Internetverbindung vorhanden":"Keine Internetverbindung";
  $("networkText").textContent=online?"Die App nutzt weiterhin nur lokale Funktionen; ein Online-KI-Backend ist noch nicht verbunden.":"Die lokal gespeicherte Oberfläche und lokale Daten bleiben verfügbar.";
}
window.addEventListener("online",updateConnection);window.addEventListener("offline",updateConnection);
applySettings();renderNotes();renderTasks();updateConnection();
if("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(err=>console.warn("Service Worker:",err)));
}
