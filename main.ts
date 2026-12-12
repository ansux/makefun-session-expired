import { mkdirSync, writeFileSync } from 'node:fs'

// The painful truth behind "your session has expired": it always happens
// three seconds before submit, and the form keeps nothing.
const line = 'Your session expired 3 seconds before you hit submit. The form remembers nothing. Neither do we.'

if (line.length > 199)
  throw new Error(`entry line is ${line.length} characters, over the 199 limit`)

mkdirSync('/output', { recursive: true })
writeFileSync('/output/entry.txt', line)
console.log(line)
