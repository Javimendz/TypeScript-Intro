import { charmander } from './injection';
export class Pokemon{


    constructor( 
        public readonly id: number, 
        public name: string){}


    Scream(){
        console.log(`${this.name.toUpperCase() } !!`);
    }

    speak(){

        console.log(`${this.name}, ${this.name}!`);

    }

    export const charmander = new Pokemon(4, 'Charmander');


    charmander.scream();
    // charmander.

}