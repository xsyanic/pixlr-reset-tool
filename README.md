# 🧹 Pixlr Reset Tool v1.1

Bypass the daily usage limit on [Pixlr.com](https://pixlr.com) and work without interruptions — edit, save, and create freely.

Compatible with all tools in the [Pixlr Suite](https://pixlr.com/suite/).

> ⚠️ **For educational use only. Use responsibly.**

---

## 🔧 Features

- 🔄 **Usage Limit Reset:** Clears Pixlr’s tracking data (`ddid`) to reset your daily quota  
- 🌐 **Pixlr-Only Activation:** Automatically runs only on Pixlr.com to prevent accidental use elsewhere
- 🧼 **Minimal UI:** Includes reset, refresh, and close controls in a clean interface  
- 💬 **Status Feedback:** Real-time messages let you know if the reset was successful  
- 🚫 **Ad Remover (BETA):** Hides in-app ads for a cleaner workspace _(experimental feature)_  
- 🔁 **Auto-Updates:** Always fetches the latest version of the script — no manual updating required  

---

## 🚀 How to Use

### Option 1: Bookmarklet (Recommended)

1. Copy the code below:

   ```js
    javascript:(()=>{if(location.hostname.includes("pixlr.com")){let n=document.createElement("div");n.id="pxrToast",n.style="position:fixed;top:20px;right:20px;background:#333;color:#fff;padding:12px 18px;border-radius:8px;font:14px sans-serif;z-index:9999;box-shadow:0 4px 12px rgba(0,0,0,.2);",n.textContent="⏳ Loading Pixlr Reset Tool...";document.body.appendChild(n);fetch("https://cdn.jsdelivr.net/gh/xsyanic/pixlr-reset-tool@master/src/tool.js").then(r=>r.text()).then(t=>{eval(t),n.remove()}).catch(e=>{console.error(e),n.textContent="❌ Failed to load script.",n.style.background="#b91c1c",setTimeout(()=>n.remove(),4e3)})}else alert("⚠️ This tool only works on Pixlr.com")})();
   ```
   
3. Create a new **bookmark** in your browser.  
4. Paste the code in the **URL** field.  
5. Go to [Pixlr.com](https://pixlr.com), then click the bookmark.

---

### Option 2: Manual Script Injection

Open your browser’s DevTools console and paste:
```js
if(location.hostname.includes("pixlr.com")){const t=document.createElement("div");t.id="pxrToast",t.textContent="⏳ Loading Pixlr Reset Tool...",t.style="position:fixed;top:20px;right:20px;background:#333;color:#fff;padding:12px 18px;border-radius:8px;font:14px sans-serif;z-index:9999;box-shadow:0 4px 12px rgba(0,0,0,.2);",document.body.appendChild(t),fetch("https://cdn.jsdelivr.net/gh/xsyanic/pixlr-reset-tool@master/src/tool.js").then(r=>r.text()).then(s=>{eval(s),t.remove()}).catch(e=>{console.error(e),t.textContent="❌ Failed to load script.",t.style.background="#b91c1c",setTimeout(()=>t.remove(),4e3)})}else alert("⚠️ This tool only works on Pixlr.com");
```

---

## 🖼️ Screenshot

![UI Preview](media/ss1.png)

_UI Preview as-of V1.1 of the tool_

---

## 👤 Author

- **@xsyanic**  
- [GitHub Profile](https://github.com/xsyanic)  
- Discord: [Join Server](https://dsc.gg/syanicxd)

---

## 📜 License

MIT License — free to use, modify, and distribute.

---

## ⚠️ Disclaimer

```
This tool modifies local browser storage and is intended for **personal use and testing** only.  
It is not affiliated with or endorsed by Pixlr. Use responsibly.
```
