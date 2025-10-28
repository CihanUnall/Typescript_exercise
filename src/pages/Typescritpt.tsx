
import React from 'react'

function Typescript() {
let message: string = "Hello, TypeScript!"
let count: number = 42
let isActive: boolean = true
let items: string[] = ["apple", "banana", "broccoli"]
let tuple: [number, string] = [1, "one"]

let age : number = 25
let age2 : any = 25

//-------------Union Types----------------------------------------

let age3 : string | number = 25 // union type
let Status : "pending" | "approved" | "rejected"   // union type

Status = "approved"
Status = "pending"

//----------Array-------------------------------------------

let names : string[] =["Cihan","John","Doe"]

let names2 : string[] =["Cihan","John","Doe"]

names2.forEach((name)=>{
  console.log(name.toUpperCase())
})

let numbers:Array<number> =[1,2,3,4,5]

numbers.forEach((num)=>{
  console.log(num * 2)
})
//-----------------Multi Type Array------------------------------------

let numbers2 : Array<number | string> = ["ali",1,"cihan",2,3,4,5]

//--------------------interface  - Type------------------------------------


interface Person {
  id: number;
  name: string;
  age: number;
}

const person: Person = {
  id: 1,
  name: "John",
  age: 30
};

  return (
    <div>
        <h4>Grundlegende Typen</h4>
      <p>{message}</p>
      <p>Count: {count}</p>
      <p>Status: {isActive ? "Active" : "Inactive"}</p>
      <p>Items: {items.join(", ")}</p>
      {/* .join method is used to convert array to string */}
      
      <p>Tuple: {tuple.join(" - ")}</p>
      <p>Number Age: {age}</p>
      <p>any Age2: {age2}</p>
    
        <hr />
        <h4>Union Types</h4>
      <p>union type Age3: {age3}</p>
      <p>Status: {Status}</p>
      <hr />
       <div>
        <h4>Array</h4>
        {names.map((name, index) => (
          <p key={index}>{name.toUpperCase()}</p>
        ))}
      </div>
      <p>Names 2:</p>
      <p>{names2.join(", ")}</p>
      <p>Numbers : {numbers.join(", ")}</p>
      <hr />
       <h4>Multi Type Array</h4>
      <p>Numbers2 : {numbers2.join(", ")}</p>
      <hr />

  <p>Person: {JSON.stringify(person)}</p>

      <hr />

    </div>
  )
}

export default Typescript
