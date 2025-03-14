const { readFileSync, writeFileSync } = require('fs');

const first = readFileSync('./content/first.txt', 'utf-8')
const second = readFileSync('./content/second.txt', 'utf-8')

console.log(first, second)

writeFileSync('./content/result-sync.txt', 
    `Here is the result : ${first}, ${second}`)

//The readFileSync reads the content of the the file specified and shows 
//the output in the terminal.

//The writeFileSync writes some value into a created file and can also 
//overwrite any content found there 