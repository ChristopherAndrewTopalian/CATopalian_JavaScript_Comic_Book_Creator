// scene_led_circuit_001.js

let scene_led_circuit_001 = [
    {
        scene: 'scene_led_circuit_001',
        sceneTitle: 'Light Circuit 001',
        description: 'Light Circuit 001 is a simple LED Circuit',
        daySetting: 1.0,
        nightSetting: 0.3,

        category: 'background',
        className: 'theBackground2',
        name: 'The background',
        theId: 'theBgId',
        texture: 'src/media/texture/background/electronics/electronics_lab_001.jpg',
        sizeX: 800
    },
    {
        category: 'character',
        name: 'ayan1',
        theId: 'ayan1',
        texture: 'src/media/texture/model/ayan/standing/model_ayan_standing_right.webp',
        sizeX: 239,
        theX: -27,
        theY: 24,
        className: 'characterStyle',
        theLayer: 6
    },
    {
        name: 'circuit_board',
        theId: 'circuit_board',
        texture: 'src/media/texture/prop/electronics/cardboard_box/cardboard_box.png',
        sizeX: 400,
        theX: 175,
        theY: 10,
        theLayer: 3
    },

    /*
    {
        name: 'rails',
        theId: 'rails',
        texture: 'src/media/texture/prop/electronics/rails/rails_paperclips_10.svg',
        sizeX: 185,
        theX: 280,
        theY: 75,
        theLayer: 4
    },
    */

    {
        name: 'led_green',
        theId: 'led_green',
        texture: 'src/media/texture/prop/electronics/led/led_green.svg',
        sizeX: 21,
        theX: 300,
        theY: 95,
        theLayer: 5
    },
    {
        name: 'resistor_100_ohm',
        theId: 'resistor_100_ohm',
        texture: 'src/media/texture/prop/electronics/resistor/resistor_100_ohm.svg',
        sizeX: 21,
        theX: 320,
        theY: 145,
        theLayer: 5
    },
    {
        name: 'batteries',
        theId: 'two_aa_batteries',
        texture: 'src/media/texture/prop/electronics/batteries/two_aa_batteries.svg',
        sizeX: 21,
        theX: 240,
        theY: 125,
        theLayer: 5
    },
    {
        name: 'wire-positive',
        theId: 'wire_positive_red',
        texture: 'src/media/texture/prop/electronics/wire/lead/wire_positive_red.svg',
        sizeX: 6,
        theX: 299,
        theY: 74,
        theLayer: 5
    },
    {
        name: 'wire-negative',
        theId: 'wire_negative_green',
        texture: 'src/media/texture/prop/electronics/wire/lead/wire_negative_green.svg',
        sizeX: 6,
        theX: 333,
        theY: 253,
        theLayer: 5
    },
    {
        name: 'wire-positive-curved',
        theId: 'wire_positive_red_curved',
        texture: 'src/media/texture/prop/electronics/wire/battery/wire_positive_red_curved.svg',
        sizeX: 50,
        theX: 246,
        theY: 73,
        theLayer: 5
    },
    {
        name: 'wire-negative-curved',
        theId: 'wire_negative_green_curved',
        texture: 'src/media/texture/prop/electronics/wire/battery/wire_negative_green_curved.svg',
        sizeX: 50,
        theX: 247,
        theY: 211,
        theLayer: 5
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

