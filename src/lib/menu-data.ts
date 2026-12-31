
import content from './content.json'
export type Item = {name:string;price:number;id:number;category:number;available?:boolean}
export type Category = {name:string;cover:number;items:Item[]}
export const menu: Category[] = content.menu as Category[]
