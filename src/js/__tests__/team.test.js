import Character from '../baseHero';
import Team from '../team';

test.each([
    [
        [
            ['MyHero', 'Bowman', 10, 10],
        ],
        1
    ],
    [
        [
            ['MyHero', 'Bowman', 10, 10],
            ['SecondHero', 'Magician', 20, 0, 20],
        ],
        2
    ],
    [
        [
            ['MyHero', 'Bowman', 10, 10],
            ['SecondHero', 'Magician', 20, 0, 20],
            ['ThirdHero', 'Zombie', 20, 0, 2, 250],
        ],
        3
    ]
])('should add correct amount of characters', (characters, amount) => {
    const team = new Team;
    characters.forEach((character) => {
        team.add(new Character(...character));
    })
    expect(team.team.size).toBe(amount);
})

test.each([
    ['MyHero', 'Bowman', 10, 10],
])('should throw an error', (...character) => {
    const team = new Team;
    team.add(new Character(...character));

    function addDuplicate() { team.add(new Character(...character)) }
    expect(addDuplicate).toThrow();
})

test.each([
    [
        [
            ['MyHero', 'Bowman', 10, 10],
        ],
        1
    ],
    [
        [
            ['MyHero', 'Bowman', 10, 10],
            ['MyHero', 'Bowman', 10, 10],
            ['MyHero', 'Bowman', 10, 10],
        ],
        1
    ],

    [
        [
            ['MyHero', 'Bowman', 10, 10],
            ['MyHero', 'Bowman', 10, 10],
            ['SecondHero', 'Magician', 20, 0, 20],
            ['MyHero', 'Bowman', 10, 10],
            ['SecondHero', 'Magician', 20, 0, 20],
            ['SecondHero', 'Magician', 20, 0, 20],
            ['ThirdHero', 'Zombie', 20, 0, 2, 250],
        ],
        3
    ],
    [
        [
            ['MyHero', 'Bowman', 10, 10],
            ['SecondHero', 'Magician', 20, 0, 20],
        ],
        2
    ],
    [
        [
            ['MyHero', 'Bowman', 10, 10],
            ['SecondHero', 'Magician', 20, 0, 20],
            ['ThirdHero', 'Zombie', 20, 0, 2, 250],
        ],
        3
    ]
])('should add all characters', (characters, amount) => {
    const team = new Team;
    let charactersToAdd = [];
    characters.forEach((character) => {
        charactersToAdd.push(new Character(...character));
    })

    team.addAll(charactersToAdd);
    expect(team.team.size).toBe(amount);
})

test.each([
    [
        [
            ['MyHero', 'Bowman', 10, 10],
            ['SecondHero', 'Magician', 20, 0, 20],
            ['ThirdHero', 'Zombie', 20, 0, 2, 250],
        ]
    ]
])('should return list of characters in team', (characters) => {
    const team = new Team;
    let charactersToAdd = [];
    characters.forEach((character) => {
        charactersToAdd.push(new Character(...character));
    })
    team.addAll(charactersToAdd);
    const teamList = team.toArray();

    expect(teamList).toEqual(charactersToAdd);
})
