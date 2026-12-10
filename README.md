# Pixlr Reset Tool

Bypass the daily usage limit on [Pixlr.com](https://pixlr.com) and work without interruptions.

Compatible with all tools in the [Pixlr Suite](https://pixlr.com/suite/).

> ⚠️ **For educational use only. Use responsibly.**

## How to Use

### Option 1: Bookmarklet (Recommended)

1. Copy the code below:

   ```js
    javascript:(()=>{if(location.hostname.includes("pixlr.com"))fetch("https://cdn.jsdelivr.net/gh/xsyanic/pixlr-reset-tool@master/src/tool.js?t="+Date.now()).then(r=>r.text()).then(eval).catch(console.error);else alert("Pixlr only!")})();
   ```
   
3. Create a new **bookmark** in your browser.  
4. Paste the code in the **URL** field.  
5. Go to [Pixlr.com](https://pixlr.com), then click the bookmark.

### Option 2: Manual Script Injection

Open your browser’s DevTools console and paste:
```js
if(location.hostname.includes("pixlr.com"))fetch("https://cdn.jsdelivr.net/gh/xsyanic/pixlr-reset-tool@master/src/tool.js?t="+Date.now()).then(r=>r.text()).then(eval).catch(console.error);else alert("Pixlr only!");
```

## Disclaimer

```
This tool modifies local browser storage and is intended for **personal use and testing** only.  
It is not affiliated with or endorsed by Pixlr. Use responsibly.
```

## License

MIT
