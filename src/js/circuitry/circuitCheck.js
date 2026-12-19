// circuitCheck.js

// Returns rail number 1 to 10 for an X position, or 0 if outside the rails
function getRailNumber(xPos, railsRect)
{
    if (xPos < railsRect.left || xPos > railsRect.right)
    {
        return 0;
    }

    let railWidth = railsRect.width / 10;
    let relativeX = xPos - railsRect.left;
    let railNumber = Math.floor(relativeX / railWidth) + 1;

    if (railNumber < 1)
    {
        railNumber = 1;
    }
    if (railNumber > 10)
    {
        railNumber = 10;
    }

    return railNumber;
}

// Checks if an element vertically overlaps the rails
function isVerticallyOnRails(elemRect, railsRect)
{
    if (elemRect.bottom < railsRect.top)
    {
        return false;
    }
    if (elemRect.top > railsRect.bottom)
    {
        return false;
    }
    return true;
}

// Gets the single rail a jumper wire is touching (using its center X)
function getWireRail(id, railsRect)
{
    let elem = ge(id);
    if (!elem)
    {
        return 0;
    }

    let rect = elem.getBoundingClientRect();
    if (!isVerticallyOnRails(rect, railsRect))
    {
        return 0;
    }

    let centerX = rect.left + (rect.width / 2);
    return getRailNumber(centerX, railsRect);
}

// Gets the left and right rail numbers a 2-leg component spans
function getComponentRails(id, railsRect)
{
    let elem = ge(id);
    if (!elem)
    {
        return { left: 0, right: 0 };
    }

    let rect = elem.getBoundingClientRect();
    if (!isVerticallyOnRails(rect, railsRect))
    {
        return { left: 0, right: 0 };
    }

    // Inset slightly from the outer edges so we sample where the legs sit
    let leftLegX = rect.left + (rect.width * 0.05);
    let rightLegX = rect.right - (rect.width * 0.05);

    let leftRail = getRailNumber(leftLegX, railsRect);
    let rightRail = getRailNumber(rightLegX, railsRect);

    return { left: leftRail, right: rightRail };
}

function checkLedCircuit()
{
    let led = ge('led_green');
    let rails = ge('rails');

    // Only run if we are in the LED circuit scene
    if (!led || !rails)
    {
        return;
    }

    let railsRect = rails.getBoundingClientRect();

    let posRail = getWireRail('wire_positive_red', railsRect);
    let negRail = getWireRail('wire_negative_green', railsRect);
    let ledRails = getComponentRails('led_green', railsRect);
    let resRails = getComponentRails('resistor_100_ohm', railsRect);

    cl('Pos Rail: ' + posRail + ' | Neg Rail: ' + negRail);
    cl('LED Rails: ' + ledRails.left + ' to ' + ledRails.right);
    cl('Resistor Rails: ' + resRails.left + ' to ' + resRails.right);

    let circuitComplete = false;

    // Make sure all parts are on the board and neither component is shorted on 1 rail
    let allOnBoard = (posRail > 0 && negRail > 0 && ledRails.left > 0 && ledRails.right > 0 && resRails.left > 0 && resRails.right > 0);
    let ledNotShorted = (ledRails.left !== ledRails.right);
    let resNotShorted = (resRails.left !== resRails.right);

    if (allOnBoard && ledNotShorted && resNotShorted && posRail !== negRail)
    {
        // Path A: Positive -> LED -> middle rail -> Resistor -> Negative
        if (ledRails.left === posRail && ledRails.right === resRails.left && resRails.right === negRail)
        {
            circuitComplete = true;
        }
        // Path B: Positive -> Resistor -> middle rail -> LED -> Negative
        else if (resRails.left === posRail && resRails.right === ledRails.left && ledRails.right === negRail)
        {
            circuitComplete = true;
        }
    }

    if (circuitComplete === true)
    {
        led.style.filter = 'brightness(1.8) drop-shadow(0px 0px 12px rgb(0, 255, 0))';
        cl('Circuit ON');
    }
    else
    {
        led.style.filter = 'brightness(1.0)';
        cl('Circuit OFF');
    }
}

// Re-check whenever you finish dragging a part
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

