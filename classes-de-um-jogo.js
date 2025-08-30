class Hero{
    constructor(heroName, heroAge, heroType){
        this.heroName = heroName
        this.heroAge = heroAge
        this.heroType = heroType
    }
    attack(){
        const attacks = {
            guerreiro: "espada",
            mago: "magia",
            monge: "artes marciais",
            ninja: "shuriken",
        }
        const attackType = attacks[this.heroType] || "ataque genérico"
        console.log(`o ${this.heroName} atacou usando ${attackType}`)
    }
}

let arthur = new Hero("Arthur", 15, "guerreiro")
let merlin = new Hero("Merlin", 16, "mago")
let bodidarma = new Hero("Bodidarma", 22, "monge")
let hanzo = new Hero("Hanzo", 12, "ninja")

let heroes = [arthur, merlin , bodidarma, hanzo]

for (let hero of heroes){
    hero.attack()
}