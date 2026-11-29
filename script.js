(() => {
  "use strict";
  // TikFinity Desktop Event API pada PC yang sama.
  const WS_URL = "ws://127.0.0.1:21213/";
  const ALERT_MS = 6000;
  const $ = id => document.getElementById(id);
  const alertBox = $("alert"), avatar = $("avatar");
  const nickname = $("nickname"), username = $("username"), debug = $("debug");
  let socket, hideTimer, reconnectTimer, lastEventSignature = "", lastEventAt = 0;
  const params = new URLSearchParams(location.search);
  const debugEnabled = params.has("debug");
  function status(message) {
    if (!debugEnabled) return;
    debug.textContent = message;
    debug.classList.add("visible");
  }
  function firstString(...values) {
    return values.find(v => typeof v === "string" && v.trim())?.trim() || "";
  }
  function showFollow(data = {}) {
    const user = data.user || data;
    const details = data.userDetails || user.userDetails || {};
    const displayName = firstString(data.nickname,user.nickname,data.displayName,user.displayName,data.uniqueId,user.uniqueId,data.username,user.username) || "Follower baru";
    const handle = firstString(data.uniqueId,user.uniqueId,data.username,user.username).replace(/^@/,"");
    const picture = firstString(data.profilePictureUrl,user.profilePictureUrl,details.profilePictureUrl,details.profilePictureUrls?.[0],user.userDetails?.profilePictureUrls?.[0]);
    nickname.textContent = displayName;
    username.textContent = handle ? "@" + handle : "Terima kasih sudah follow!";
    if (picture && /^https:\/\//i.test(picture)) {
      avatar.onerror = () => avatar.style.visibility = "hidden";
      avatar.onload = () => avatar.style.visibility = "visible";
      avatar.src = picture;
    } else {
      avatar.removeAttribute("src");
      avatar.style.visibility = "hidden";
    }
    clearTimeout(hideTimer);
    alertBox.classList.remove("hide","show");
    void alertBox.offsetWidth;
    alertBox.classList.add("show");
    alertBox.setAttribute("aria-hidden","false");
    hideTimer = setTimeout(() => {
      alertBox.classList.remove("show");
      alertBox.classList.add("hide");
      alertBox.setAttribute("aria-hidden","true");
    }, ALERT_MS);
  }
  function handleMessage(raw) {
    let packet;
    try { packet = JSON.parse(raw); }
    catch { status("Pesan bukan JSON: " + String(raw).slice(0,100)); return; }
    const eventName = String(packet.event || packet.type || "").toLowerCase();
    const data = packet.data || packet.payload || packet;
    if (eventName !== "follow") {
      if (debugEnabled && eventName) status("Event diterima: " + eventName + " (menunggu follow)");
      return;
    }
    const signature = String(data.userId || data.user?.userId || data.uniqueId || data.user?.uniqueId || data.nickname || Date.now());
    const now = Date.now();
    if (signature === lastEventSignature && now - lastEventAt < 1800) return;
    lastEventSignature = signature; lastEventAt = now;
    showFollow(data);
    status("FOLLOW diterima: " + firstString(data.nickname,data.user?.nickname,data.uniqueId,data.user?.uniqueId,"nama tidak tersedia"));
  }
  function connect() {
    clearTimeout(reconnectTimer);
    status("Menghubungkan ke " + WS_URL);
    try {
      socket = new WebSocket(WS_URL);
      socket.addEventListener("open",() => status("WebSocket tersambung. Menunggu event FOLLOW…"));
      socket.addEventListener("message",event => handleMessage(event.data));
      socket.addEventListener("error",() => status("WebSocket error. Pastikan TikFinity Desktop aktif."));
      socket.addEventListener("close",() => {
        status("Koneksi terputus. Mencoba ulang dalam 3 detik…");
        reconnectTimer = setTimeout(connect,3000);
      });
    } catch(error) {
      status("Tidak dapat membuka WebSocket: " + error.message);
      reconnectTimer = setTimeout(connect,3000);
    }
  }
  window.addEventListener("keydown",event => {
    if (event.key.toLowerCase() === "t") {
      showFollow({nickname:"CamelUngu Supporter",uniqueId:"follower_demo"});
      status("Preview lokal aktif (bukan event TikTok asli).");
    }
  });
  if (params.has("demo")) setTimeout(() => showFollow({nickname:"CamelUngu Supporter",uniqueId:"follower_demo"}),800);
  connect();
})();