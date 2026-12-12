import { mkdirSync, writeFileSync } from 'node:fs'

const line = 'Your session expired 3 seconds before you hit submit. The form remembers nothing. Neither do we.'

mkdirSync('/output', { recursive: true })
writeFileSync('/output/entry.txt', line)
console.log(line)
