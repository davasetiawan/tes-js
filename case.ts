interface performance {

id : number
name : string
departement : string
salary : number 
rating : number
}
const employeesperformance: performance[] = [
  { id: 1, name: 'Alice', departement: 'Engineering', salary: 9000, rating: 5 },
  { id: 2, name: 'Bob', departement: 'HR', salary: 7000, rating: 3 },
  { id: 3, name: 'Charlie', departement: 'Engineering', salary: 8500, rating: 4 },
  { id: 4, name: 'Diana', departement: 'Sales', salary: 6000, rating: 5 },
  { id: 5, name: 'Ethan', departement: 'Engineering', salary: 10000, rating: 2 },
];

const uppercase = employeesperformance.map(upper =>{
    const {name} = upper 
    const t = name.toUpperCase()
    return (t)
}) 
console.log(uppercase) //case 1 task a

const salaryandratiing = employeesperformance.filter(rated => {
    const {salary , rating} = rated
    return salary >8000 && rating >4
})
console.log(salaryandratiing) //case 1  task b

const rating = employeesperformance.find(rated => {
    const {rating}= rated
    return rating == 5
})
console.log(rating) // case 1 task c

interface librarybook {

id : number
title : string
author : string
year : number 
available : boolean
}

const library: librarybook[] = [
  { id: 111, title: '1984', author: 'George Well', year: 1949, available: true  },
  { id: 222, title: 'The Hobbit', author: 'J.R.R Tolkien', year: 1937, available: false },
  { id: 333, title: 'Sapiens', author: 'Yuval N. Harari', year: 2011, available: true },
  { id: 444, title: 'Animal Farm', author: 'George Well', year: 1945, available: true },
  { id: 555, title: 'Harry Potter', author: 'J.K Rowling', year: 1997, available: false },
];

const addserial = library.map(filter => {
    const {title , year}= filter
    const serial ='Serial'
    const boom = serial + "" + title
    return year < 2000 && boom
})
console.log(addserial) //case 2 task a

const gorwell =library.filter(filter => {
    const {author,available} = filter 
    return author === "George Well" && available === true
})
console.log(gorwell) //case 2 task b

const unvailable = library.find(find => {
    const {title , available} = find
    return title && available === false
})
console.log(unvailable) //case 2 task c

interface onlinecourse {

id : number
title : string
category : string
students : number 
rating : number
}

const online: onlinecourse[] = [
  { id: 1, title: 'JavaScript Mastery', category: 'Programming', students: 6000, rating: 4.8  },
  { id: 2, title: 'UI/UX Basics', category: 'Design', students: 2000, rating: 4.2 },
  { id: 3, title: 'React Advanced', category: 'Program,ing', students: 4500, rating: 4.6 },
  { id: 4, title: 'Digital Marketing', category: 'Marketing', students: 3500, rating: 4.0 },
  { id: 5, title: 'TypeScript', category: 'Programming', students: 2500, rating: 4.9 },
];

const titletorating = online.map(rate => {
    const {title , rating} = rate
    return title + ""+ rating
})
console.log(titletorating) // case 3 task a

const prog = online.filter(filter => {
    const{category,rating}= filter
    return category === 'Progamming' && rating > 4.5
})
console.log(prog) // case 3 task b
 
const firstcour=online.find(find => {
    const {title,students} = find
    return students > 5000
})
console.log(firstcour) // case 3 task c

interface pesawat {

id : number
airline : string
destination : string
price : number 
available : boolean
}

const flights: pesawat[] = [
  { id: 1, airline: "AirAsia", destination: "Bangkok", price: 300, available: true },
  { id: 2, airline: "Japan Airlines", destination: "Tokyo", price: 1200, available: true },
  { id: 3, airline: "Garuda", destination: "Jakarta", price: 450, available: false },
  { id: 4, airline: "Singapore Airlines", destination: "Singapore", price: 350, available: true },
  { id: 5, airline: "ANA", destination: "Tokyo", price: 800, available: true },
];

const tiga = flights.map(map => {
    const {airline,destination,price} =map
    return airline+destination+price
})
console.log(tiga)// case 4 task a

const plek = flights.filter(filter => {
    const {airline,price,available}=filter
    return airline && price <500 && available=== true
})
console.log(plek) // case 4 task b

const tokyo = flights.find(find => {
    const  {destination,airline} = find
    return airline && destination === 'Tokyo'
})
console.log(tokyo)//case 4 task c

interface ecomerece {

id : number
name : string
category : string
price : number 
discount : number
inStock : boolean
}

const products: ecomerece[] = [
  { id: 1, name: "Laptop", category: "Electronics", price: 1500, discount: 10, inStock: true },
  { id: 2, name: "Shoes", category: "Fashion", price: 80, discount: 20, inStock: true },
  { id: 3, name: "Smartphone", category: "Electronics", price: 900, discount: 15, inStock: false },
  { id: 4, name: "Book", category: "Education", price: 40, discount: 0, inStock: true },
  { id: 5, name: "Headphones", category: "Electronics", price: 200, discount: 5, inStock: true },
];

const result = products.map(item => {
    const { name, price, discount } = item
    const finalPrice = price * (1 - discount)
    return { name, finalPrice }
});
console.log(result)// case 5 task a

const $100 = products.filter(filter => {
    const {name, price, discount, inStock} = filter 
    const finalPrice = price * (1 - discount)
    return name && finalPrice && inStock === true
}) 
console.log($100) // case task b

const electronik = products.find (find => {
    const {name, category} = find
    return name && category === 'Electronics'
})




