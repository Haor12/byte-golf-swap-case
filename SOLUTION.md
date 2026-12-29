```ts
let s="";process.stdin.on("data",c=>s+=c).on("end",()=>console.log(s.replace(/[a-zA-Z]/g,c=>c<="Z"?c.toLowerCase():c.toUpperCase()).replace(/\n+$/,"")));
```
