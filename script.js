
(function(){
  const STORAGE_KEY = "myDoc"; // key for localStorage

  const editor      = document.getElementById("editor");
  const titleInput  = document.getElementById("title");
  const saveBtn     = document.querySelector(".Save");
  const downloadBtn = document.querySelector(".download_doc");
  const autosaveToggle = document.getElementById("autosaveToggle");
  const lastSavedEl = document.getElementById("lastsaved");

  //Load from localStorage on page load
  function load(){
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw){
      const doc = JSON.parse(raw);
      titleInput.value = doc.title || "";
      editor.value     = doc.content || "";
      lastSavedEl.innerText = "Last Saved : " + (doc.updatedAt || "—");
    }
  }

  //Save to localStorage
  function save(){
    const doc = {
      title: titleInput.value,
      content: editor.value,
      updatedAt: new Date().toLocaleString()
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
    lastSavedEl.innerText = "Last Saved : " + doc.updatedAt;
  }
  //Download current document as .txt
  function downloadDoc(){
    const title = titleInput.value || "Untitled";
    const content = editor.value;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = title + ".txt";
    document.body.appendChild(a); // required for Firefox
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
  }
  //Autosave every 2s (only if toggle checked)
  setInterval(()=>{
    if (autosaveToggle.checked){
      save();
    }
  }, 2000);

  //Events
  saveBtn.addEventListener("click", save);
  downloadBtn.addEventListener("click",downloadDoc );

  //Init
  load();
})();

