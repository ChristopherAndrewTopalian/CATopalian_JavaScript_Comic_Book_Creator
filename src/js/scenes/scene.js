// scene.js

let THE_SCENE;

let sceneMoods = {
    bright: 'brightness(1.2) contrast(1.2)',
    dark: 'brightness(0.6) contrast(1.2)',
    shadow: 'drop-shadow(10px 10px 10px black)',
    brightShadow: 'brightness(1.2) contrast(1.2) drop-shadow(10px 10px 10px black)',
    darkShadow: 'brightness(0.6) contrast(1.2) drop-shadow(10px 10px 10px black)'
};

function scene(whichArray)
{
    eraseAll();

    if (ge('breadboard'))
    {
        ge('breadboard').remove();
    }

    for (let x = 0; x < whichArray.length; x++)
    {
        let item = whichArray[x];

        // Allow omitting 'type' by reading the file extension automatically
        let type = item.type;
        if (!type && item.texture)
        {
            type = item.texture.split('.').pop().toLowerCase();
        }
        else if (!type && item.theUrl)
        {
            type = item.theUrl.split('.').pop().toLowerCase();
        }

        // Default ID
        let itemId = 'sceneItem_' + x;
        if (item.theId)
        {
            itemId = item.theId;
        }
        else if (item.name)
        {
            itemId = item.name;
        }

        // Default X position
        let posX = 0;
        if (item.theX !== undefined)
        {
            posX = item.theX;
        }

        // Default Y position
        let posY = 0;
        if (item.theY !== undefined)
        {
            posY = item.theY;
        }

        // Default Layer (backgrounds go on layer 1, everything else on layer 5)
        let layer = 5;
        if (item.category === 'background')
        {
            layer = 1;
        }

        // Override layer if the item specifies one
        if (item.theLayer !== undefined)
        {
            layer = item.theLayer;
        }
        else if (item.theZindex !== undefined)
        {
            layer = item.theZindex;
        }

        if (item.theIdToMove)
        {
            idToMove = item.theIdToMove;
        }

        // IMAGES (png, webp, jpg, jpeg, svg, gif)
        if (type === 'png' || type === 'webp' || type === 'jpg' ||
        type === 'jpeg' || type === 'svg' || type === 'gif')
        {
            let theImage = ce('img');
            theImage.id = itemId;

            if (item.texture)
            {
                theImage.src = item.texture;
            }
            else
            {
                theImage.src = '';
            }

            if (item.className)
            {
                theImage.className = item.className;
            }
            else
            {
                theImage.className = 'propStyle';
            }

            theImage.style.position = 'absolute';
            theImage.style.left = posX + 'px';
            theImage.style.top = posY + 'px';

            if (item.sizeX !== undefined)
            {
                theImage.style.width = item.sizeX + 'px';
            }
            else
            {
                theImage.style.width = '150px';
            }

            theImage.style.zIndex = layer;

            if (item.theOpacity !== undefined)
            {
                theImage.style.opacity = item.theOpacity;
            }
            else
            {
                theImage.style.opacity = 1;
            }

            if (item.rotationAmount)
            {
                theImage.style.rotate = item.rotationAmount;
            }
            else
            {
                theImage.style.rotate = '0deg';
            }

            if (item.sizeY)
            {
                theImage.style.height = item.sizeY + 'px';
            }

            if (item.kind)
            {
                theImage.style.objectFit = item.kind;
            }

            // Combine flips cleanly so horizontal + vertical don't overwrite each other
            let scaleX = 1;
            if (item.flipHorizontal === true)
            {
                scaleX = -1;
            }

            let scaleY = 1;
            if (item.flipVertical === true)
            {
                scaleY = -1;
            }

            if (scaleX !== 1 || scaleY !== 1)
            {
                theImage.style.transform = 'scaleX(' + scaleX + ') scaleY(' + scaleY + ')';
            }

            // One-line lighting/mood presets or custom filter
            if (item.filter)
            {
                theImage.style.filter = item.filter;
            }
            else if (item.mood && sceneMoods[item.mood])
            {
                theImage.style.filter = sceneMoods[item.mood];
            }

            theImage.oncontextmenu = function()
            {
                clickSound();
                idToMove = theImage.id;
                menuOptions(theImage.id);

                let rot = parseFloat(theImage.style.rotate) || 0;
                let width = parseFloat(theImage.style.width) || theImage.offsetWidth;
                let left = parseFloat(theImage.style.left) || 0;
                let top = parseFloat(theImage.style.top) || 0;
                let z = parseFloat(theImage.style.zIndex) || 0;
                let op = window.getComputedStyle(theImage).getPropertyValue('opacity');

                ge('rotationInput').value = rot;
                ge('rotationSlider').value = rot;
                ge('sizeInput').value = width;
                ge('sizeSlider').value = width;
                ge('zIndexInput').value = z;
                ge('posXInput').value = left;
                ge('posXSlider').value = left;
                ge('posYInput').value = top;
                ge('posYSlider').value = top;
                ge('opacityInput').value = op;
                ge('opacitySlider').value = op;
            };

            ba(theImage);
            makeElementDraggable(theImage);
        }

        // VIDEOS (mp4)
        else if (type === 'mp4')
        {
            let videoElement = ce('video');
            videoElement.id = itemId;

            if (item.className)
            {
                videoElement.className = item.className;
            }
            else
            {
                videoElement.className = 'propStyle';
            }

            videoElement.style.position = 'absolute';
            videoElement.style.left = posX + 'px';
            videoElement.style.top = posY + 'px';
            videoElement.style.zIndex = layer;

            if (item.sizeX !== undefined)
            {
                videoElement.style.width = item.sizeX + 'px';
            }
            else
            {
                videoElement.style.width = '300px';
            }

            videoElement.style.height = 'auto';
            videoElement.style.objectFit = 'cover';
            videoElement.loop = true;
            videoElement.muted = true;
            ba(videoElement);

            let videoSource = ce('source');
            if (item.theUrl)
            {
                videoSource.src = item.theUrl;
            }
            else
            {
                videoSource.src = item.texture;
            }
            videoSource.type = 'video/mp4';
            videoElement.append(videoSource);

            videoElement.oncontextmenu = function()
            {
                hoverSound();
                idToMove = videoElement.id;
                menuOptions(videoElement.id);
            };

            makeElementDraggable(videoElement);
        }

        // DIV CONTAINERS
        else if (type === 'div')
        {
            let theDiv = ce('div');
            theDiv.id = itemId;
            theDiv.style.position = 'absolute';
            theDiv.style.left = posX + 'px';
            theDiv.style.top = posY + 'px';
            theDiv.style.zIndex = layer;
            ba(theDiv);

            makeElementDraggable(theDiv);
        }
    }

    currentScene = whichArray;
    makeDescription(whichArray);

    currentScene = whichArray;
    makeDescription(whichArray);

    if (typeof checkLedCircuit === 'function')
    {
        if (whichArray[0] && whichArray[0].scene === 'scene_led_circuit_001')
        {
            makeBreadboard(10, 280, 70);
        }

        setTimeout(function()
        {
            checkLedCircuit();
        }, 100);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

