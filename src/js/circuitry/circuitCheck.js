// circuitCheck.js

// circuitCheck.js

function areTouching(idA, idB)
{
    let a = ge(idA);
    let b = ge(idB);

    if (!a || !b)
    {
        return false;
    }

    let rectA = a.getBoundingClientRect();
    let rectB = b.getBoundingClientRect();

    if (rectA.right < rectB.left)
    {
        return false;
    }
    if (rectA.left > rectB.right)
    {
        return false;
    }
    if (rectA.bottom < rectB.top)
    {
        return false;
    }
    if (rectA.top > rectB.bottom)
    {
        return false;
    }

    return true;
}

// Returns a list of rail numbers (1 to N) that a component is touching
function getTouchedRails(componentId)
{
    let touched = [];

    for (let x = 1; x <= breadboardRailCount; x++)
    {
        if (areTouching(componentId, 'rail_' + x))
        {
            touched.push(x);
        }
    }

    return touched;
}

// Resets all vertical rails back to neutral silver
function resetRailColors()
{
    for (let x = 1; x <= breadboardRailCount; x++)
    {
        let rail = ge('rail_' + x);
        if (rail)
        {
            rail.style.backgroundColor = 'rgb(190, 190, 195)';
            rail.style.boxShadow = 'none';
        }
    }
}

function highlightRail(railNumber, color, glowColor)
{
    let rail = ge('rail_' + railNumber);
    if (rail)
    {
        rail.style.backgroundColor = color;
        rail.style.boxShadow = '0px 0px 8px ' + glowColor;
    }
}

function checkLedCircuit()
{
    let led = ge('led_green');
    let board = ge('breadboard');

    // Only run if we are in the LED circuit scene
    if (!led || !board)
    {
        return;
    }

    resetRailColors();

    let posTouched = getTouchedRails('wire_positive_red');
    let negTouched = getTouchedRails('wire_negative_green');
    let ledTouched = getTouchedRails('led_green');
    let resTouched = getTouchedRails('resistor_100_ohm');

    let posRail = 0;
    if (posTouched.length > 0)
    {
        posRail = posTouched[0];
        highlightRail(posRail, 'rgb(255, 90, 90)', 'rgb(255, 0, 0)');
    }

    let negRail = 0;
    if (negTouched.length > 0)
    {
        negRail = negTouched[0];
        highlightRail(negRail, 'rgb(90, 230, 110)', 'rgb(0, 255, 0)');
    }

    let ledLeft = 0;
    let ledRight = 0;
    if (ledTouched.length > 0)
    {
        ledLeft = ledTouched[0];
        ledRight = ledTouched[ledTouched.length - 1];
    }

    let resLeft = 0;
    let resRight = 0;
    if (resTouched.length > 0)
    {
        resLeft = resTouched[0];
        resRight = resTouched[resTouched.length - 1];
    }

    cl('Pos Rail: ' + posRail + ' | Neg Rail: ' + negRail);
    cl('LED Rails: ' + ledLeft + ' to ' + ledRight);
    cl('Resistor Rails: ' + resLeft + ' to ' + resRight);

    let circuitComplete = false;
    let middleRail = 0;

    let allOnBoard = (posRail > 0 && negRail > 0 && ledLeft > 0 && resLeft > 0);
    let ledNotShorted = (ledLeft !== ledRight);
    let resNotShorted = (resLeft !== resRight);

    if (allOnBoard && ledNotShorted && resNotShorted && posRail !== negRail)
    {
        // Path A: Positive -> LED -> middle rail -> Resistor -> Negative
        if (ledLeft === posRail && ledRight === resLeft && resRight === negRail)
        {
            circuitComplete = true;
            middleRail = ledRight;
        }
        // Path B: Positive -> Resistor -> middle rail -> LED -> Negative
        else if (resLeft === posRail && resRight === ledLeft && ledRight === negRail)
        {
            circuitComplete = true;
            middleRail = resRight;
        }
    }

    if (circuitComplete === true)
    {
        highlightRail(middleRail, 'rgb(255, 220, 80)', 'rgb(255, 200, 0)');

        // Multi-layer glow: hot inner core + neon middle + wide outer bloom
        led.style.filter =
            'brightness(2.2) ' +
            'saturate(2.0) ' +
            'drop-shadow(0px 0px 3px rgb(220, 255, 220)) ' +
            'drop-shadow(0px 0px 10px rgb(0, 255, 60)) ' +
            'drop-shadow(0px 0px 22px rgb(0, 255, 0))';

        cl('Circuit ON');
    }
    else
    {
        // Dimmed unlit state so the jump to ON is unmistakable
        led.style.filter = 'brightness(0.55) saturate(0.7)';

        cl('Circuit OFF');
    }
}

document.addEventListener('mouseup', function()
{
    checkLedCircuit();
});

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

