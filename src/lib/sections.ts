
import content from './content.json'
export const sections: {name:string;ids:number[]}[] = content.sections as {name:string;ids:number[]}[]
export const covers: {id:number;label:string;title:string;end:string;en:string}[] =
  content.covers as {id:number;label:string;title:string;end:string;en:string}[]
