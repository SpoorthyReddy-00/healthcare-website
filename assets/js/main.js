// Accordion
document.querySelectorAll(".acc button").forEach(btn => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    btn.setAttribute("aria-expanded", String(!expanded));
    if (panel) panel.hidden = expanded;
  });
});

// Contact form demo validation
const form = document.getElementById("contactForm");
function setHint(id, msg){ const el=document.getElementById(id); if(el) el.textContent=msg; }
function validEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const reason = document.getElementById("reason");
  const message = document.getElementById("message");

  let ok = true;
  if(!name.value.trim()){ setHint("nameHint","Please enter your name."); ok=false; } else setHint("nameHint","");
  if(!email.value.trim() || !validEmail(email.value.trim())){ setHint("emailHint","Enter a valid email."); ok=false; } else setHint("emailHint","");
  if(!reason.value.trim()){ setHint("reasonHint","Please select a reason."); ok=false; } else setHint("reasonHint","");
  if(!message.value.trim() || message.value.trim().length < 10){ setHint("messageHint","Enter at least 10 characters."); ok=false; } else setHint("messageHint","");

  if(ok){
    alert("Demo request submitted (front-end only). Ready to connect to a CMS form plugin.");
    form.reset();
  }
});
