// galleryMaker.js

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
    mainDiv.style.width = '620px';
    mainDiv.style.height = '340px';
    mainDiv.style.zIndex = '10000';
    mainDiv.style.border = '1px solid rgb(80, 80, 80)';
    mainDiv.style.borderRadius = '6px';
    mainDiv.style.overflow = 'hidden';
    ba(mainDiv);

    let subDiv = ce('div');
    subDiv.style.display = 'grid';
    subDiv.style.gridTemplateColumns = 'repeat(4, 1fr)';
    subDiv.style.gap = '10px';
    subDiv.style.padding = '32px 12px 12px 12px';
    subDiv.style.width = '100%';
    subDiv.style.height = '100%';
    subDiv.style.boxSizing = 'border-box';
    subDiv.style.overflowY = 'auto';
    subDiv.style.backgroundColor = 'rgba(30, 30, 30, 0.95)';
    mainDiv.append(subDiv);

    let theCloseX = ce('button');
    theCloseX.textContent = 'X';
    theCloseX.className = 'ourButton';
    theCloseX.style.position = 'absolute';
    theCloseX.style.left = '4px';
    theCloseX.style.top = '4px';
    theCloseX.style.width = '24px';
    theCloseX.style.height = '24px';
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

        let itemSize = 150;
        if (item.sizeX !== undefined)
        {
            itemSize = item.sizeX;
        }

        let itemLabel = '';
        if (item.name)
        {
            itemLabel = item.name;
        }
        else if (item.theId)
        {
            itemLabel = item.theId;
        }

        // Uniform sleek tile for each item
        let tile = ce('div');
        tile.style.display = 'flex';
        tile.style.flexDirection = 'column';
        tile.style.alignItems = 'center';
        tile.style.justifyContent = 'space-between';
        tile.style.height = '115px';
        tile.style.padding = '8px';
        tile.style.boxSizing = 'border-box';
        tile.style.backgroundColor = 'rgb(42, 42, 45)';
        tile.style.border = '1px solid rgb(70, 70, 75)';
        tile.style.borderRadius = '6px';
        tile.style.cursor = 'pointer';
        tile.title = itemLabel + '\n' + item.texture;

        tile.onmouseover = function()
        {
            hoverSound();
            tile.style.borderColor = 'rgb(0, 200, 255)';
        };

        tile.onmouseout = function()
        {
            tile.style.borderColor = 'rgb(70, 70, 75)';
        };

        // Fixed-height box so tall images can never push or squish the label
        let imgBox = ce('div');
        imgBox.style.width = '100%';
        imgBox.style.height = '74px';
        imgBox.style.display = 'flex';
        imgBox.style.alignItems = 'center';
        imgBox.style.justifyContent = 'center';
        imgBox.style.overflow = 'hidden';
        tile.append(imgBox);

        // Auto-fitted thumbnail
        let thumb = ce('img');
        thumb.src = item.texture;
        thumb.style.width = 'auto';
        thumb.style.height = 'auto';
        thumb.style.maxWidth = '100%';
        thumb.style.maxHeight = '100%';
        thumb.style.objectFit = 'contain';
        imgBox.append(thumb);

        // Short name label at the bottom of the tile (locked height)
        let labelDiv = ce('div');
        labelDiv.textContent = itemLabel;
        labelDiv.style.color = 'rgb(220, 220, 220)';
        labelDiv.style.fontSize = '11px';
        labelDiv.style.lineHeight = '16px';
        labelDiv.style.height = '16px';
        labelDiv.style.flexShrink = '0';
        labelDiv.style.textAlign = 'center';
        labelDiv.style.width = '100%';
        labelDiv.style.whiteSpace = 'nowrap';
        labelDiv.style.overflow = 'hidden';
        labelDiv.style.textOverflow = 'ellipsis';
        tile.append(labelDiv);

        tile.onclick = function()
        {
            clickSound();

            spawnCount += 1;

            let baseId = 'item';
            if (item.theId)
            {
                baseId = item.theId;
            }
            else if (item.name)
            {
                baseId = item.name;
            }

            let spawned = ce('img');
            spawned.id = baseId + '_' + spawnCount;
            spawned.src = item.texture;

            if (item.className)
            {
                spawned.className = item.className;
            }
            else
            {
                spawned.className = 'propStyle';
            }

            spawned.style.position = 'absolute';
            spawned.style.left = '300px';
            spawned.style.top = '200px';
            spawned.style.width = itemSize + 'px';

            if (item.theLayer !== undefined)
            {
                spawned.style.zIndex = item.theLayer;
            }
            else
            {
                spawned.style.zIndex = 5;
            }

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

        subDiv.append(tile);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

