import { readFileSync } from 'node:fs'
console.log(readFileSync("file.txt", "utf-8"))

//const p = await Bun.file('file.txt').text()
//console.log(p);
 console.log(process.env.DB_PASSWORD);