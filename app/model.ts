// ENTITY objects
export class Visitor{
  id : number
  reason : string
  arrived : Date
  
  constructor(n:number, r:string, a:Date) {
    this.id = n
    this.reason = r
    this.arrived = a
  }
}

export class Clerk {
  name : string
  helpingNow : Visitor | undefined
  numHelped : number

  constructor(s:string, h:Visitor | undefined, n:number) {
    this.name = s
    this.helpingNow = h
    this.numHelped = n
  }
}
export class Model {
 visitors : Visitor[]
 clerks : Clerk[]
 
 constructor() {
   this.visitors = []

   this.clerks = []
 }

}
