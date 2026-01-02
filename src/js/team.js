export default class Team {
    constructor() {
        this.team = new Set();
        this.charExistsErrorText = 'Character is already in team: ';
    }

    add(newCharacter) {
        this.team.forEach((teamCharacter) => {
            if (teamCharacter.name == newCharacter.name) {
                throw new Error(this.charExistsErrorText, teamCharacter.name)
            }
        })
        this.team.add(newCharacter);
    }

    addAll(characters) {
        characters.forEach((character) => {
            try {
                this.add(character)
            } catch (error) {
                // console.warn(this.charExistsErrorText, character.name)
            }
        });
    }

    toArray() {
        return [...this.team];
    }
}