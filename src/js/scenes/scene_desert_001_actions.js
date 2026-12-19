// scene_desert_001_actions.js

// give the timers handles so we can
// remove the timers when scene is changed

/*
scene_desert_001_actions() starts three setInterval(..., 20) loops (china_j-20, f16_fighting_falcon, mq-1c_warrior) without storing their timer IDs. As soon as you switch to another scene and eraseAll() removes those images, those three timers keep firing 50 times a second forever and throw Cannot read properties of null errors.
*/

function scene_desert_001_actions()
{
    startAnimation('china_j-20', 'flyLeft', 2);
    startAnimation('f16_fighting_falcon', 'flyLeft', 2);
    startAnimation('mq-1c_warrior', 'flyLeft', 1);
}




function scene_desert_001_actions2()
{
    if (ge('ayan'))
    {
        cl('Ayan is here in the Desert');
    }

    if (ge('china_j-20'))
    {
        let amount = 1;
    
        let startingPos = gr('china_j-20').left;

        setInterval(function()
        {
            ge('china_j-20').style.left = (startingPos + amount) + 'px';
    
            amount -= 2;
        }, 20);
    }

    //-//

    if (ge('f16_fighting_falcon'))
    {
        let amount = 1;
    
        let startingPos = gr('f16_fighting_falcon').left;

        setInterval(function()
        {
            ge('f16_fighting_falcon').style.left = (startingPos + amount) + 'px';
    
            amount -= 2;
        }, 20);
    }

    if (ge('mq-1c_warrior'))
    {
        let amount = 1;
    
        let startingPos = gr('mq-1c_warrior').left;

        setInterval(function()
        {
            ge('mq-1c_warrior').style.left = (startingPos + amount) + 'px';
    
            amount -= 2;
        }, 20);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

