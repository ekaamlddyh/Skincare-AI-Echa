const $ = (id) => document.getElementById(id);
const messages = $("messages");
let history = [];
let profile = {};
let busy = false;

function toast(text) {
  const el = $("toast");
  el.textContent = text;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2600);
}

function escapeHTML(value) {
  return value.replace(
    /[&<>"']/g,
    (ch) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[ch],
  );
}

function formatAI(text) {
  const lines = escapeHTML(text).split("\n");
  let html = "";
  let list = "";

  function closeList() {
    if (list) {
      html += `</${list}>`;
      list = "";
    }
  }

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      closeList();
      continue;
    }

    const heading = line.match(/^#{1,3}\s+(.+)$/);
    const bullet = line.match(/^[-*]\s+(.+)$/);
    const numbered = line.match(/^\d+[.)]\s+(.+)$/);

    const formatted = line
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>");

    if (heading) {
      closeList();
      html += `<h3>${heading[1]}</h3>`;
    } else if (bullet || numbered) {
      const type = bullet ? "ul" : "ol";
      if (list !== type) {
        closeList();
        html += `<${type}>`;
        list = type;
      }
      html += `<li>${(bullet || numbered)[1]}</li>`;
    } else {
      closeList();
      html += `<p>${formatted}</p>`;
    }
  }

  closeList();
  return html;
}

function addMessage(role, text) {
  const wrap = document.createElement("div");
  wrap.className = `message ${role}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "ai" ? "✿" : "K";

  const bubble = document.createElement("div");
  bubble.className = "bubble";

  if (role === "ai") {
    bubble.innerHTML = formatAI(text);
  } else {
    const p = document.createElement("p");
    p.textContent = text;
    bubble.appendChild(p);
  }

  wrap.append(avatar, bubble);
  messages.appendChild(wrap);
  messages.scrollTop = messages.scrollHeight;
}

function getProfile() {
  return {
    jenis_kulit: $("skinType").value,
    masalah_kulit: $("skinConcern").value,
    sensitivitas: $("sensitivity").value,
    cuaca: $("weather").value,
  };
}
$("saveProfile").onclick = () => {
  profile = getProfile();
  toast("Profil kulit akan digunakan untuk konsultasi berikutnya.");
};
async function sendFeedback(rating, answer, container) {
  const comment = prompt("Ada komentar tambahan? (Opsional)") || "";
  try {
    const res = await fetch("api/feedback.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating, answer, comment, profile }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Gagal menyimpan feedback");
    container.innerHTML = "<small>Terima kasih atas feedback Kakak! 💗</small>";
  } catch (e) {
    toast(e.message);
  }
}
async function ask(text) {
  if (busy || !text.trim()) return;
  busy = true;
  $("sendButton").disabled = true;
  addMessage("user", text);
  history.push({ role: "user", content: text });
  const payload = {
    message: text,
    history: history.slice(-12),
    profile: getProfile(),
  };
  const loading = document.createElement("div");
  loading.className = "message ai";
  loading.id = "loading";
  loading.innerHTML =
    '<div class="avatar">✿</div><div class="bubble"><p>AI sedang menyusun jawaban...</p></div>';
  messages.appendChild(loading);
  messages.scrollTop = messages.scrollHeight;
  try {
    const res = await fetch("api/chat.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok)
      throw new Error(data.error || "Terjadi kesalahan saat menghubungi AI.");
    history.push({ role: "assistant", content: data.reply });
    $("loading")?.remove();
    addMessage("ai", data.reply);
  } catch (e) {
    $("loading")?.remove();
    history.pop();
    addMessage(
      "ai",
      "Maaf, Kak. " +
        e.message +
        " Periksa koneksi dan konfigurasi API key OpenRouter.",
    );
  } finally {
    busy = false;
    $("sendButton").disabled = false;
    $("userInput").focus();
  }
}
$("chatForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("userInput");
  const text = input.value.trim();
  if (text) {
    input.value = "";
    ask(text);
  }
});
$("userInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    $("chatForm").requestSubmit();
  }
});
document
  .querySelectorAll(".suggestion")
  .forEach((btn) => (btn.onclick = () => ask(btn.dataset.prompt)));
$("clearChat").onclick = () => {
  history = [];
  messages.innerHTML = "";
  addMessage(
    "ai",
    "Halo, Kak! 👋 Ada yang ingin ditanyakan tentang perawatan kulit hari ini?",
  );
};
