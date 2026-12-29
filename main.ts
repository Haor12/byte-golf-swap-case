let data = "";
process.stdin.on("data", (chunk: Buffer) => { data += chunk.toString(); });
process.stdin.on("end", () => {
  process.stdout.write(data.replace(/[A-Za-z]/g, (c) => c === c.toLowerCase() ? c.toUpperCase() : c.toLowerCase()));
});
