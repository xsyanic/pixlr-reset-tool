# 🧹 Pixlr Reset Tool

A bookmarklet tool that resets the daily usage limit on [Pixlr.com](https://pixlr.com) by clearing local user-specific settings.

> ⚠️ For educational purposes only. Use responsibly.

---

## 🔧 Features

- 🔄 Resets Pixlr’s daily usage limit by clearing tracking data (`ddid`)
- 🧭 Only runs on Pixlr.com — prevents accidental use elsewhere
- 🧼 Simple and clean UI with reset, refresh, and close controls
- 🗨️ Status messages let you know if the reset was successful or not


---

## 🚀 How to Use

### Option 1: Bookmarklet (Recommended)

1. Copy the code below:

   ```js
    javascript:(()=>{if(location.hostname.includes("pixlr.com")){fetch("https://raw.githubusercontent.com/xsyanic/pixlr-reset-tool/refs/heads/main/tool.js").then(r=>r.text()).then(t=>eval(t));}else{alert("This tool only works on Pixlr.com");}})();
   ```
   
3. Create a new **bookmark** in your browser.  
4. Paste the code in the **URL** field.  
5. Go to [Pixlr.com](https://pixlr.com), then click the bookmark.

---

### Option 2: Manual Script Injection

Open your browser’s DevTools console and paste:
```js
fetch("https://raw.githubusercontent.com/xsyanic/pixlr-reset-tool/refs/heads/main/tool.js")
  .then(r => r.text())
  .then(t => eval(t));
```

---

## 🖼️ Screenshot

![UI Preview](https://i.imgur.com/ObRZklE.png)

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
