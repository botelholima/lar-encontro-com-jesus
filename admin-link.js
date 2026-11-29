/* Public URL only. Configure after Worker deployment. */
const ADMIN_PANEL_URL = "https://lar-central.botelholima.workers.dev";
document.addEventListener("DOMContentLoaded",()=>{if(!/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev\/?$/.test(ADMIN_PANEL_URL))return;const a=document.getElementById("admin-open");if(!a)return;a.href=ADMIN_PANEL_URL;a.hidden=false;document.getElementById("admin-status").textContent="O painel solicitará a autenticação do administrador autorizado.";});
