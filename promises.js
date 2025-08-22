import fs from 'fs/promises'

const c = await fs.writeFile("muskan.txt", "\nThis is fs promises used when we have callback hell with simple fs")
const a = await fs.readFile("muskan.txt")
console.log(a.toString(),c)