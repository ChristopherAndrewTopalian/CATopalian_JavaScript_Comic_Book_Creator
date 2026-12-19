// galleryMaker.js

let spawnCount = 0;

function galleryMaker(whichArray)
{
    let menuId = 'gallery';

    if (ge(menuId))
    {
        ge(menuId).remove();
        return;
    }

    sortByNameAndCategory(whichArray, 'up');

    let mainDiv = ce('div');
    mainDiv.id = menuId;
    mainDiv.style.position = 'fixed';
    mainDiv.style.left = '30px';
    mainDiv.style.top = '30px';
    mainDiv.style.width = '600px';
    mainDiv.style.height = '300px';
    mainDiv.style.zIndex = '10000';
    ba(mainDiv);

    let subDiv = ce('div');
    subDiv.style.display = 'grid';
    subDiv.style.gridTemplateColumns = 'auto auto auto';
    subDiv.style.width = '700px';
    subDiv.style.height = '300px';
    subDiv.style.overflowY = 'scroll';
    subDiv.style.backgroundColor = 'rgba(30, 30, 30, 0.9)';
    mainDiv.append(subDiv);

    let theCloseX = ce('button');
    theCloseX.textContent = 'X';
    theCloseX.className = 'ourButton';
    theCloseX.style.position = 'absolute';
    theCloseX.style.left = '0px';
    theCloseX.style.top = '-2px';
    theCloseX.style.width = '25px';
    theCloseX.style.height = '25px';
    theCloseX.onmouseover = function()
    {
        hoverSound();
    };
    theCloseX.onclick = function()
    {
        ge(menuId).remove();
    };
    mainDiv.append(theCloseX);

    for (let x = 0; x < whichArray.length; x++)
    {
        let item = whichArray[x];
        let itemSize = item.sizeX || 150;

        let thumb = ce('img');
        thumb.className = 'gridItemStyle';
        thumb.src = item.texture;
        thumb.style.width = itemSize + 'px';
        thumb.title = (item.name || item.theId || '') + '\n' + item.texture;
        thumb.style.cursor = 'pointer';
        thumb.style.position = 'relative';
        thumb.style.left = (item.posX || 0) + 'px';
        thumb.style.top = (item.posY || 20) + 'px';

        thumb.onmouseover = function()
        {
            hoverSound();
        };

        thumb.onclick = function()
        {
            clickSound();

            spawnCount += 1;
            let baseId = item.theId || item.name || 'item';

            let spawned = ce('img');
            spawned.id = baseId + '_' + spawnCount;
            spawned.src = item.texture;
            spawned.className = item.className || 'propStyle';
            spawned.style.position = 'absolute';
            spawned.style.left = '300px';
            spawned.style.top = '200px';
            spawned.style.width = itemSize + 'px';
            spawned.style.zIndex = item.theLayer || 5;

            if (item.filter)
            {
                spawned.style.filter = item.filter;
            }
            else if (item.mood && typeof sceneMoods !== 'undefined' && sceneMoods[item.mood])
            {
                spawned.style.filter = sceneMoods[item.mood];
            }

            ba(spawned);
            makeElementDraggable(spawned);

            idToMove = spawned.id;
            menuOptions(spawned.id);
            setMenuOptionsValuesOnRightClick(spawned.id);

            spawned.oncontextmenu = function()
            {
                idToMove = spawned.id;
                menuOptions(spawned.id);
                menuAnimationsArrayOfObjectsHere(animationsArrayOfObjects, 'animation');
                setMenuOptionsValuesOnRightClick(spawned.id);
            };
        };

        subDiv.append(thumb);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

