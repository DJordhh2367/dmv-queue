'use client'
import React from 'react'
import { Clerk, Model, Visitor } from './model'

let nextVisitor = 1 //First Visitor has ID #1

export default function Home() {
  const [model, setModel] = React.useState(new Model())
  const [redraw, setRedraw] = React.useState(0)

 // CONTROLLER object (there are three...)

 // Adds a visitor to the waiting area with the next ID
 // Returns the new Visitor.
 const addVisitor = () => {
   const reason = document.getElementById("reason") as HTMLInputElement
    model.visitors.push(new Visitor (nextVisitor, reason.value, new Date()))
    nextVisitor++
    reason.value = "" //Clear input
   setRedraw(redraw+1)
 }

 // Adds a free clerk with zero visitors helped. Returns the new Clerk.
 const addClerk = () => {
  const name = document.getElementById("name") as HTMLInputElement
   model.clerks.push(new Clerk (name.value, undefined, 0))
   name.value = "" 
   
  setRedraw(redraw+1)
}


// Removes a clerk by name, but only if they exist and are not helping anyone.
 const removeClerk = () => {
  const name = document.getElementById("name") as HTMLInputElement
  const clerk = model.clerks.find(c => c.name === name.value)

  if (clerk !== undefined && clerk.helpingNow === undefined) {
    model.clerks = model.clerks.filter(c => c.name !== name.value)
  }

  name.value = ""
  setRedraw(redraw+1)
}


// Moves a waiting visitor to a free clerk (the clerk's helpingNow is set and
// the visitor leaves the waiting area).
const assignVisitor = () => {
  const idToAssign = document.getElementById("assignId") as HTMLInputElement
  const clerkToAssign = document.getElementById("assignClerk") as HTMLInputElement

  const visitor = model.visitors.find(v => v.id === Number(idToAssign.value))
  const clerk = model.clerks.find(c => c.name === clerkToAssign.value)

  if (visitor !== undefined && clerk !== undefined && clerk.helpingNow === undefined) {
    clerk.helpingNow = visitor
    model.visitors = model.visitors.filter(v => v.id !== Number (idToAssign.value))
  }

  idToAssign.value = ""
  clerkToAssign.value = ""
  setRedraw(redraw + 1)
}



// Frees a busy clerk and increments numHelped.
const clearClerk = () => {
  const clerkToClear = document.getElementById("name") as HTMLInputElement
  const clerk = model.clerks.find(c => c.name === clerkToClear.value)

  if (clerk !== undefined && clerk.helpingNow !== undefined) {
    clerk.helpingNow = undefined
    clerk.numHelped++
  }

  clerkToClear.value = ""
  setRedraw(redraw + 1)
}
 

 

 // BOUNDARY object
 return (
 <main className="flex min-h-screen flex-col items-center justify-between p-24">
   <div>
   <h1>Welcome to the DMV</h1>
   <b>Visitor Reason: </b><input id="reason" data-testid="reason" type="text" />
        <button className="button" data-testid="addvisitor" onClick={() => addVisitor()}>Add Visitor</button>


   <h2>Waiting Area</h2>
   {
   model.visitors.map(v => 
    <p key={v.id}><b>Visitor #{v.id}</b>: {v.reason}, Arrived: {v.arrived.toLocaleTimeString()} </p>)
   }

   <b>Clerk Name: </b><input id="name" data-testid="name" type="text" />
        <button className="button" data-testid="addclerk" onClick={() => addClerk()}>Add Clerk</button>
        <button className="button" data-testid="removeclerk" onClick={() => removeClerk()}>Remove Clerk</button>
        <button className="button" data-testid="clear" onClick={() => clearClerk()}>Clear Clerk</button>




   <h2>Active Clerks</h2>
   {
    model.clerks.map (n =>
      <p key ={n.name}><b>{n.name}:</b> {n.helpingNow === undefined ? "Open" : `Helping # ${n.helpingNow.id}`}, Number of Visitors helped: {n.numHelped} </p>
    )
   }
   <b>Clerk Name: </b>
        <input id="assignClerk" data-testid="assignclerk" type="text" />
        <b>Visitor ID: </b>
        <input id="assignId" data-testid="assignid" type="text" />
        <button className="button" data-testid="assign" onClick={() => assignVisitor()}>Assign Visitor</button>


   </div>
 </main>
 )
}
