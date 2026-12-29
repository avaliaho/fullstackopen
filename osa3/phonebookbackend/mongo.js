const mongoose = require('mongoose');

if (process.argv.length < 3) {
    console.log('give password as argument')
    process.exit(1)
}

const password = process.argv[2]

// Name and number were given as command line arguments, so we will add a new person to the database
if (process.argv.length == 5) {
    const personName = process.argv[3]
    const personNumber = process.argv[4]

    const url = `mongodb+srv://aleksandervaliaho7_db_user:${password}@cluster0.irayokl.mongodb.net/personApp?retryWrites=true&w=majority&appName=Cluster0`

    mongoose.set('strictQuery', false)
    mongoose.connect(url, { family: 4 })

    const personSchema = new mongoose.Schema({
        name: String,
        number: String,
    })

    const Person = mongoose.model('Person', personSchema)

    const person = new Person({
        name: personName,
        number: personNumber,
    })

    person.save().then(result => {
        console.log(`added ${personName} number ${personNumber} to phonebook`)
        mongoose.connection.close()
    })
}

// No name or number was given as command line arguments, so we will print all persons in the database
if (process.argv.length == 3) {
    const url = `mongodb+srv://aleksandervaliaho7_db_user:${password}@cluster0.irayokl.mongodb.net/personApp?retryWrites=true&w=majority&appName=Cluster0`

    mongoose.set('strictQuery', false)
    mongoose.connect(url, { family: 4 })

    const personSchema = new mongoose.Schema({
        name: String,
        number: String,
    })

    const Person = mongoose.model('Person', personSchema)

    Person.find({}).then(result => {
        console.log('phonebook:')
        result.forEach(person => {
            console.log(person.name, person.number)
        })
        mongoose.connection.close()
    })
}