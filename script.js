// حطي رقم الواتساب هنا بالصيغة الدولية، مثال: 213550000000
const WHATSAPP_NUMBER = "213XXXXXXXXX";

document.getElementById("f").addEventListener("submit", function (e) {
  e.preventDefault();
  if (WHATSAPP_NUMBER.includes("X")) {
    alert("قبل النشر، حطي رقم الواتساب في ملف script.js");
    return;
  }
  const data = new FormData(this);
  const lines = [...new Set(data.keys())]
    .map(k => [k, data.getAll(k).join("، ").trim()])
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`);
  const msg = `السلام عليكم، حابة نطلب طقم صلاة من Ouiss Collection 🤎\n\n${lines.join("\n")}\n\nسعر الطقم: 2500 دج`;
  window.location.href = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`;
});
