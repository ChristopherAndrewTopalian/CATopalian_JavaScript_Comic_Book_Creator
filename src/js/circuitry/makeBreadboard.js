// makeBreadboard.js

let breadboardRailCount = 10;

function makeBreadboard(numberOfRails, posX, posY)
{
    if (numberOfRails === undefined)
    {
        numberOfRails = 10;
    }

    if (posX === undefined)
    {
        posX = 280;
    }

    if (posY === undefined)
    {
        posY = 75;
    }

    breadboardRailCount = numberOfRails;

    // Remove existing breadboard if one is already on the page
    if (ge('breadboard'))
    {
        ge('breadboard').remove();
    }

    let railWidth = 10;
    let railGap = 9;
    let padding = 10;
    let totalWidth = (numberOfRails * (railWidth + railGap)) + padding;

    // Main draggable container
    let mainDiv = ce('div');
    mainDiv.id = 'breadboard';
    mainDiv.style.position = 'absolute';
    mainDiv.style.left = posX + 'px';
    mainDiv.style.top = posY + 'px';
    mainDiv.style.width = totalWidth + 'px';
    mainDiv.style.height = '215px';
    mainDiv.style.zIndex = 4;
    mainDiv.style.backgroundColor = 'rgba(20, 20, 20, 0.25)';
    mainDiv.style.borderRadius = '6px';
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    // Top Positive Rail (+)
    let posRail = ce('div');
    posRail.id = 'rail_positive';
    posRail.title = 'Positive Rail (+)';
    posRail.style.position = 'absolute';
    posRail.style.left = padding + 'px';
    posRail.style.top = '6px';
    posRail.style.width = (totalWidth - (padding * 2)) + 'px';
    posRail.style.height = '10px';
    posRail.style.backgroundColor = 'rgb(200, 40, 40)';
    posRail.style.borderRadius = '4px';
    mainDiv.append(posRail);

    //-//

    // Bottom Negative Rail (-)
    let negRail = ce('div');
    negRail.id = 'rail_negative';
    negRail.title = 'Negative Rail (-)';
    negRail.style.position = 'absolute';
    negRail.style.left = padding + 'px';
    negRail.style.bottom = '6px';
    negRail.style.width = (totalWidth - (padding * 2)) + 'px';
    negRail.style.height = '10px';
    negRail.style.backgroundColor = 'rgb(40, 170, 60)';
    negRail.style.borderRadius = '4px';
    mainDiv.append(negRail);

    //-//

    // Vertical Paperclip Rails (rail_1 through rail_N)
    for (let x = 1; x <= numberOfRails; x++)
    {
        let rail = ce('div');
        rail.id = 'rail_' + x;
        rail.title = 'Rail ' + x;
        rail.style.position = 'absolute';
        rail.style.left = (padding + ((x - 1) * (railWidth + railGap))) + 'px';
        rail.style.top = '26px';
        rail.style.width = railWidth + 'px';
        rail.style.height = '163px'; // here
        rail.style.backgroundColor = 'rgb(190, 190, 195)';
        rail.style.border = '1px solid rgb(100, 100, 100)';
        rail.style.borderRadius = '4px';
        mainDiv.append(rail);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

