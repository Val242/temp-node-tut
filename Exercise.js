const student1 = 'Valentine'
const student2 = 'Nelly'
const student3 = 'Kelly'

module.exports = {student1 , student2 , student3}

function test(){
    console.log(`The Best engineer is ${student1}`)
}
test()
module.exports = test()
