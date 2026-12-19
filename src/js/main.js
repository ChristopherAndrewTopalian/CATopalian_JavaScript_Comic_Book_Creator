// menuDropDownScenes.js

/*
menuDropDownScenes.js & menuDropDownMenu.js: theOption.onclick does not fire reliably on <option> tags in modern Chromium browsers — moving the handler to theSelect.onchange fixes it across all browsers.
*/

function menuDropDownScenes(whichArray, whichId, menuName, whichSound, theX, theY)
{
    let theSelect = ce("select");
    theSelect.id = "menuDropDownScenes";
    theSelect.style.position = "fixed";
    theSelect.style.right = theX + "px";
    theSelect.style.top = theY + "px";
    theSelect.style.zIndex = 1000000;
    theSelect.title = "menuDropDownScenes()";
    theSelect.className = "ourDropDown";
    theSelect.onmouseout = function()
    {
        ge("menuDropDownScenes").style.opacity = "0.0";
    };
    theSelect.onmouseover = function()
    {
        hoverSound();

        ge("menuDropDownScenes").style.opacity = "1.0";
    };
    ba(theSelect);

    //-//

    // default to first option if no match is found
    let defaultIndex = 0;

    // append options to dropdown
    for (let x = 0; x < whichArray.length; x++)
    {
        let theOption = ce("option");
        theOption.text = whichArray[x].name;
        theOption.className = "tags";
        theOption.onclick = function()
        {
            // playSound(whichSound, 1.0);

            scene(whichArray[x].obj);

            sceneEvents(whichArray, x);

            currentScene = whichArray[x];
        };

        // check if this is desired default scene (scene_tv_room_001)
        if (whichArray[x].name === 'scene_tv_room_001')
        {
            // store index of default scene
            defaultIndex = x;
            // set currentScene to default
            currentScene = whichArray[x];
        }
        theSelect.append(theOption);
    }

    // set default selected option to be 'scene_tv_room_001'
    theSelect.selectedIndex = defaultIndex;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// shortcuts.js

function ge(whichId)
{
    let result = document.getElementById(whichId);
    return result;
}

function ce(whichType)
{
    let result = document.createElement(whichType);
    return result;
}

function ba(whichElement)
{
    let result = document.body.append(whichElement);
    return result;
}

function cl(whichMessage)
{
    let result = console.log(whichMessage);
    return result;
}

function qsa(whichTypeOrClass)
{
    let result = document.querySelectorAll(whichTypeOrClass);

    return result;
}

function ct(whichText)
{
    let result = document.createTextNode(whichText);
    return result;
}

function gr(whichId)
{
    let result =  ge(whichId).getBoundingClientRect();
    return result;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// worldVariables.js

let online = false;

let interfaceHidden = false;

// if true, right click context menu off
// if false, right click context menu shows
let preventRightClickFlag = false;

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// makeBgChooserButton.js

function makeBgChooserButton(whichX, whichY, whichId)
{
    let counter = 0;

    let chooserId = whichId;

    if (ge(chooserId))
    {
        ge(chooserId).remove();
    }

    let mainDiv = ce('div');
    mainDiv.style.zIndex = 1000;
    mainDiv.id = chooserId;
    //mainDiv.style.overflowY = 'scroll';
    mainDiv.title = whichId;
    mainDiv.style.width = 100 + 'px';
    ge('inputContainer').append(mainDiv);

    //-//

    let bgInput = ce('input');
    bgInput.type = 'file';
    bgInput.multiple = true;
    // bgInput.id = chooserId;
    bgInput.onchange = function(event)
    {
        bgFiles = event.target.files;

        if (bgFiles && bgFiles.length > 0)
        {
            // remove any existing character
            if (ge('bg'))
            {
                ge('bg').remove();
            }

            //-//

            // make character
            let theBg = ce('img');
            theBg.id = 'bg';
            theBg.style.width = 700 + 'px';

            theBg.src = URL.createObjectURL(bgFiles[0]);

            // random
            //theBg.src = URL.createObjectURL(bgFiles[Math.floor(Math.random() * bgFiles.length)]);

            //theBg.style.position = 'absolute';

            //theBg.style.left = Math.floor(Math.random() * 500) + 'px';
            //theBg.style.top = Math.floor(Math.random() * 100) + 'px';
            //theBg.style.height = '500px';
            ba(theBg);
        }
    }
    bgInput.style.display = 'none';
    mainDiv.append(bgInput);

    //-//

    let openBgBtn = ce('button');
    openBgBtn.textContent = 'Load BG';
    openBgBtn.onclick = function()
    {
        bgInput.click();
    };
    mainDiv.append(openBgBtn);

    //-//

    let backButton = ce('button');
    backButton.textContent = '<=';
    backButton.onclick = function()
    {
        if (counter > 0)
        {
            counter -= 1;
            //characterFiles[counter];

            ge('bg').src = URL.createObjectURL(bgFiles[counter]);
        }
    };
    mainDiv.append(backButton);

    //-//

    let forwardButton = ce('button');
    forwardButton.textContent = '=>';
    forwardButton.onclick = function()
    {
        if (counter < bgFiles.length)
        {
            counter += 1;
            //characterFiles[counter];

            ge('bg').src = URL.createObjectURL(bgFiles[counter]);
        }
    };
    mainDiv.append(forwardButton);

    //-//

    let randomButton = ce('button');
    randomButton.textContent = 'Random';
    randomButton.onclick = function()
    {
        // remove any existing character
        if (ge('bg'))
        {
            ge('bg').remove();
        }

        // make bg
        let theBg = ce('img');
        theBg.src = URL.createObjectURL(bgFiles[Math.floor(Math.random() * bgFiles.length)]);
        theBg.id = 'bg';
        theBg.style.width = 700 + 'px';
        ba(theBg);
    };
    mainDiv.append(randomButton);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// makeCharacterChooseButton.js

function makeCharacterChooseButton(whichX, whichY, whichId)
{
    let characterFiles = [];
    let counter = 0;
    let rezPositionLeft = 200;
    let rezPositionTop = 20;

    let characterHeight = 300;
    let layer = 1000;

    if (ge(whichId))
    {
        ge(whichId).remove();
    }

    let mainDiv = ce('div');
    mainDiv.id = whichId;
    mainDiv.style.zIndex = layer;
    mainDiv.title = whichId;
    mainDiv.style.width = 100 + 'px';
    //mainDiv.style.overflowY = 'scroll';
    ge('inputContainer').append(mainDiv);

    //-//

    let characterInput = ce('input');
    characterInput.type = 'file';
    characterInput.multiple = true;
    characterInput.id = whichId;
    characterInput.style.display = 'none';

    characterInput.onchange = function(event)
    {
        characterFiles = event.target.files;

        if (characterFiles && characterFiles.length > 0)
        {
            // remove any existing character
            if (ge('character' + counter))
            {
                ge('character' + counter).remove();
            }

            // make character
            let character = ce('img');
            character.id = 'character' + counter;

            character.src = URL.createObjectURL(characterFiles[0]);

            /*
            // random
            character.src = URL.createObjectURL(
                characterFiles[Math.floor(Math.random() * characterFiles.length)]
            );
            */

            character.style.position = 'absolute';
            character.style.left = rezPositionLeft + 'px';
            character.style.top = rezPositionTop + 'px';
            character.style.zIndex = 1000;
            character.style.height = characterHeight + 'px';

            ba(character);
            makeElementDraggable(character);

            menuOptions(character.id);
        }
    };
    mainDiv.append(characterInput);

    //-//

    let openCharacterButton = ce('button');
    openCharacterButton.textContent = 'Load Character';
    openCharacterButton.style.lineHeight = '12px';
    openCharacterButton.title = 'characterChoose Choose Multiple Textures';
    openCharacterButton.onclick = function()
    {
        characterInput.click();
    };
    mainDiv.append(openCharacterButton);

    //-//

    let backButton = ce('button');
    backButton.textContent = '<=';
    backButton.onclick = function()
    {
        if (counter > 0)
        {
            counter -= 1;
            //characterFiles[counter];

            ge('character0').src = URL.createObjectURL(characterFiles[counter]);
        }
    };
    mainDiv.append(backButton);

    //-//

    let forwardButton = ce('button');
    forwardButton.textContent = '=>';
    forwardButton.onclick = function()
    {
        if (counter < characterFiles.length)
        {
            counter += 1;
            //characterFiles[counter];

            ge('character0').src = URL.createObjectURL(characterFiles[counter]);
        }
    };
    mainDiv.append(forwardButton);

    //-//

    let randomButton = ce('button');
    randomButton.textContent = 'Random';
    randomButton.onclick = function()
    {
        // remove any existing character
        if (ge('character' + counter))
        {
            ge('character' + counter).remove();
        }

        // make character
        let character = ce('img');
        character.src = URL.createObjectURL(characterFiles[Math.floor(Math.random() * characterFiles.length)]);
        character.id = 'character' + counter;
        character.style.position = 'absolute';

        character.style.zIndex = layer;

        character.style.left = rezPositionLeft + 'px';
        character.style.top = rezPositionTop + 'px';

        character.style.height = characterHeight + 'px';
        ba(character);

        makeElementDraggable(character);
    };
    mainDiv.append(randomButton);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// makeCharacterGalleryChooser.js

function makeCharacterGalleryChooser(whichX, whichY, whichId)
{
    let characterFiles = [];
    let counter = 0;
    let rezPositionLeft = 200;
    let rezPositionTop = 300;

    let characterHeight = 100;
    let layer = 3000;

    //-//

    let mainDiv = ce('div');
    mainDiv.id = whichId;
    mainDiv.style.zIndex = layer;
    mainDiv.title = whichId;
    //mainDiv.style.width = 70 + 'px';
    mainDiv.style.overflowY = 'scroll';
    ge('inputContainer').append(mainDiv);

    //-//

    let characterInput = ce('input');
    characterInput.type = 'file';
    characterInput.multiple = true;
    characterInput.id = whichId;
    characterInput.onchange = function (event)
    {
        // clear the existing gallery and buttons
        let existingGallery = ge('galleryContainer');
    
        if (existingGallery)
        {
            existingGallery.remove();
        }

        // remove any existing buttons
        let existingMinimizeButton = ge('minimizeButton');
        if (existingMinimizeButton)
        {
            existingMinimizeButton.remove();
        }

        let existingMaximizeButton = ge('maximizeButton');
        if (existingMaximizeButton)
        {
            existingMaximizeButton.remove();
        }

        // get the newly selected files
        characterFiles = event.target.files;

        if (characterFiles && characterFiles.length > 0)
        {
            let galleryContainer = ce('div');
            galleryContainer.id = 'galleryContainer';

            // center the gallery on the screen
            galleryContainer.style.position = 'fixed';
            galleryContainer.style.left = '20px';
            galleryContainer.style.top = '20px';
            //galleryContainer.style.top = '50%';
            //galleryContainer.style.left = '50%';
            //galleryContainer.style.transform = 'translate(-50%, -50%)'; // center it
            galleryContainer.style.overflowY = 'scroll';
            galleryContainer.style.overflowX = 'scroll';
            galleryContainer.style.display = 'grid';
            galleryContainer.style.gridTemplateColumns = 'auto auto auto';

            galleryContainer.style.width = 400 + 'px';
            galleryContainer.style.height = 300 + 'px';
            galleryContainer.style.border = 'solid 2px rgb(0, 255, 255)';
            galleryContainer.style.zIndex = 40000;
            galleryContainer.style.gap = '3px';
            galleryContainer.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
            ba(galleryContainer);

            //-//

            let minimizeButton = ce('button');
            minimizeButton.textContent = '_';
            minimizeButton.id = 'minimizeButton';  // Give it a unique ID
            minimizeButton.onclick = function()
            {
                ge('galleryContainer').style.display = 'none';
            };
            mainDiv.append(minimizeButton);

            //-//

            let maximizeButton = ce('button');
            maximizeButton.textContent = 'O';
            maximizeButton.id = 'maximizeButton';  // give it a unique ID
            maximizeButton.onclick = function()
            {
                ge('galleryContainer').style.display = 'block';
            };
            mainDiv.append(maximizeButton);

            //-//

            // populate gallery with new files
            for (let x = 0; x < characterFiles.length; x++)
            {
                let character = ce('img');
                character.id = 'character' + counter;

                character.src = URL.createObjectURL(characterFiles[x]);

                character.onclick = function ()
                {
                    counter += 1;

                    clickSound2();

                    let theChoice = ce('img');
                    theChoice.src = character.src;
                    theChoice.id = characterFiles[x].name + counter;
                    theChoice.style.position = 'absolute';
                    theChoice.style.left = 500 + 'px';
                    theChoice.style.top = 100 + 'px';
                    theChoice.style.zIndex = 500000;
                    theChoice.style.width = 200 + 'px';

                    theChoice.oncontextmenu = function()
                    {
                        idToMove = theChoice.id;

                        //setMenuOptionsValuesOnRightClick(theChoice.id);

                        menuOptions(theChoice.id);
                    }
                    ba(theChoice);

                    makeElementDraggable(theChoice);
                };

                character.style.zIndex = 1000;
                character.style.height = characterHeight + 'px';

                galleryContainer.append(character);

                makeElementDraggable(character);
            }
            ba(galleryContainer);
        }
    };
    characterInput.style.display = 'none';
    mainDiv.append(characterInput);

    //-//

    let openGalleryButton = ce('button');
    openGalleryButton.textContent = 'Choose Images';
    openGalleryButton.onclick = function()
    {
        characterInput.click();
    };
    mainDiv.append(openGalleryButton);

    //-//

    let randomButton = ce('button');
    randomButton.textContent = 'Random';
    randomButton.onclick = function()
    {
        // remove any existing character
        if (ge('character' + counter))
        {
            ge('character' + counter).remove();
        }

        // make character
        let character = ce('img');
        character.src = URL.createObjectURL(characterFiles[Math.floor(Math.random() * characterFiles.length)]);
        character.id = 'character' + counter;
        character.style.position = 'absolute';

        character.style.zIndex = layer;

        character.style.left = rezPositionLeft + 'px';
        character.style.top = rezPositionTop + 'px';
        character.style.height = characterHeight + 'px';
        ba(character);

        makeElementDraggable(character);
    };
    mainDiv.append(randomButton);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// makeDescription.js

function makeDescription(whichArray)
{
    let theId = 'sceneDescription';

    let mainDiv = ce("div");
    mainDiv.id = theId;
    mainDiv.style.position = "fixed";
    mainDiv.style.right = "15px";
    mainDiv.style.bottom = "40px";
    mainDiv.style.paddingLeft = "12px";
    mainDiv.style.paddingRight = "12px";
    mainDiv.style.paddingTop = "3px";
    mainDiv.style.paddingBottom = "3px";
    mainDiv.style.borderRadius = "8px";
    mainDiv.style.zIndex = 900;
    mainDiv.style.backgroundColor = "black";
    mainDiv.className = "menuStyle";
    mainDiv.style.color = "rgb(255, 255, 255)";
    ba(mainDiv);

    //-//
 
    let theTitle = ce("div");
    theTitle.textContent = whichArray[0].sceneTitle;
    theTitle.style.fontWeight = 'bold';
    mainDiv.append(theTitle);

    //-//

    let scene = ce("div");
    scene.textContent = whichArray[0].scene;
    mainDiv.append(scene);

    //-//

    mainDiv.append(ce('hr'));

    //-//

    let description = ce("div");
    description.textContent = whichArray[0].description;
    mainDiv.append(description);

    //-//

    // remove mainDiv after 2 seconds
    setTimeout(function()
    {
        if (ge(mainDiv.id))
        {
            ge(mainDiv.id).remove();
        }
    }, 2000);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// makeInputContainer.js

function makeInputContainer(whichFlag)
{
    if (ge('inputMain'))
    {
        ge('inputMain').remove();
    }

    let mainDiv = ce('div');
    mainDiv.style.position = 'absolute';
    mainDiv.style.right = 10 + 'px';
    mainDiv.style.top = 20 + 'px';
    mainDiv.id = 'inputMain';
    mainDiv.style.zIndex = 10000;
    mainDiv.style.border = 'solid 1px rgb(255, 255, 255)';
    mainDiv.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    mainDiv.style.width = 150 + 'px';
    //mainDiv.style.overflowY = 'scroll';
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    // close button
    mainDiv.append(closeButton('inputMain'));

    /*
    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.style.width = 25 + "px";
    theCloseX.style.height = 25 + "px";
    theCloseX.onclick = function()
    {
        ge("inputMain").remove();
    };
    mainDiv.append(theCloseX);
    */

    //-//

    let inputContainer = ce('div');
    inputContainer.id = 'inputContainer';
    //inputContainer.style.overflowY = 'scroll';
    inputContainer.style.paddingLeft = '4px';
    inputContainer.style.paddingRight = '4px';
    //inputContainer.style.margin = '0px 2px';
    inputContainer.style.display = 'flex';
    inputContainer.style.flexDirection = 'column';
    inputContainer.title = 'inputContainer';
    inputContainer.style.gap = 2 + 'px';
    mainDiv.append(inputContainer);

    //-//

    if (whichFlag == 'true')
    {
        inputContainer.append(ce('hr'));

        makeCharacterChooseButton(0, 30, 'characterChooser');

        inputContainer.append(ce('hr'));

        // bg chooser on the left
        makeBgChooserButton(0, 200, 'bgChooser');

        inputContainer.append(ce('hr'));

        makeCharacterGalleryChooser(0, 200, 'characterGallery');

        inputContainer.append(ce('hr'));
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// makeTextureInfoBox.js

/*
makeTextureInfoBox.js: Appends <details> inside <summary> instead of <summary> inside <details>.
*/

function makeTextureInfoBox()
{
    let sectionId = 'textureInfo';

    //-//

    if (ge(sectionId))
    {
        ge(sectionId).remove();
    }

    //-//

    let mainDiv = ce('div');
    mainDiv.id = sectionId;
    mainDiv.style.position = "fixed";
    mainDiv.style.left = 500 + "px";
    mainDiv.style.top = 0 + "px";
    mainDiv.style.zIndex = 10000;
    ba(mainDiv);

    //-//

    let summaryContainer = ce('summary');
    mainDiv.append(summaryContainer);

    //-//

    let detailsContainer = ce('details');
    detailsContainer.textContent = 'Texture Info';
    summaryContainer.append(detailsContainer);

    //-//

    let textureInfo = ce("textarea");
    textureInfo.id = 'textBoxTextureChosen';
    textureInfo.style.width = 273 + "px";
    textureInfo.style.height = 75 + "px";
    textureInfo.style.backgroundColor = "rgb(0, 0, 0)";
    textureInfo.style.color = "rgb(255, 255, 255)";
    textureInfo.title = 'makeTextureInfoBox()';
    textureInfo.className = "quickOptionsButtons";

    detailsContainer.append(textureInfo);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// makeZoomIcon.js

function makeZoomIcon()
{
    // theZoomIcon
    let theZoomIcon = ce("img");
    theZoomIcon.id = 'zoomIcon';
    theZoomIcon.style.position = "fixed";
    theZoomIcon.style.left = 20 + "px";
    theZoomIcon.style.top = 300 + "px";
    theZoomIcon.style.width = 10 + "px";
    theZoomIcon.src = "src/media/texture/prop/arrow/arrow_four_way.png";
    theZoomIcon.style.zIndex = 4000000000;
    theZoomIcon.style.border = 'solid 1px white';

    //-//

    // left click zoom icon to change icon opacity
    let flagClick = false;

    theZoomIcon.onclick = function()
    {
        if (flagClick == false)
        {
            ge("zoomIcon").style.opacity = 0.2;
            flagClick = true;
        }
        else if (flagClick == true)
        {
            ge("zoomIcon").style.opacity = 1.0;
            flagClick = false;
        }
    };

    //----//

    // right click on zoom icon to start zoom mode
    theZoomIcon.oncontextmenu = function()
    {
        theZoomIcon.style.position = "absolute";
        idToMove = "zoomIcon";
    };

    ba(theZoomIcon);

    makeElementDraggable(theZoomIcon);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// anim001.js

let flagAnim001 = false;
let animTimer001;

let whichFlag = false;
let whichTimer;

function anim001(whichId)
{
    playSound("sfx_warp_001", 1.0);

    let startingPosition = ge(whichId).getBoundingClientRect().x;

    // whichTimer = setInterval(function()
    //{
        if (whichFlag == false)
        {
           let x = ge(whichId).offsetLeft;

           x = x + 1;

           ge(whichId).style.left= x + "px";

           // flip horizontal
           ge(whichId).style.transform = "scaleX(1)";

           // if (ge(whichId).getBoundingClientRect().x > startingPosition + 200)

            if (ge(whichId).getBoundingClientRect().x > startingPosition)
            {
                whichFlag = true;
            }
        }
        else if (whichFlag == true)
        {
            let x = ge(whichId).offsetLeft;

            x = x - 1;

            ge(whichId).style.left= x + "px";

            // flip horizontal
            ge(whichId).style.transform = "scaleX(-1)";

            if (ge(whichId).getBoundingClientRect().x < startingPosition - 500)
            {
                whichFlag = false;
            }
        }
    //} , 20);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// animationLoop.js

function startAnimation(whichId, animType, speed)
{
    let el = ge(whichId);
    if (!el)
    {
        return;
    }

    el.classList.add('animated');
    el.dataset.anim = animType; // 'flyLeft', 'paceX', 'bobY'
    el.dataset.animSpeed = speed || 2;
    el.dataset.animDir = 1;
    el.dataset.startX = parseFloat(el.style.left) || el.offsetLeft;
    el.dataset.startY = parseFloat(el.style.top) || el.offsetTop;
}

function stopAnimation(whichId)
{
    let el = ge(whichId);
    if (el)
    {
        el.classList.remove('animated');
        delete el.dataset.anim;
    }
}

function runAnimations()
{
    let items = document.getElementsByClassName('animated');

    for (let i = 0; i < items.length; i++)
    {
        let el = items[i];
        let type = el.dataset.anim;
        let speed = Number(el.dataset.animSpeed) || 2;
        let dir = Number(el.dataset.animDir) || 1;
        let x = parseFloat(el.style.left) || 0;
        let y = parseFloat(el.style.top) || 0;

        if (type === 'flyLeft')
        {
            el.style.left = (x - speed) + 'px';
        }
        else if (type === 'paceX')
        {
            let startX = Number(el.dataset.startX) || 0;
            let nextX = x + (speed * dir);
            el.style.left = nextX + 'px';

            if (nextX > startX + 120)
            {
                el.dataset.animDir = -1;
                el.style.transform = 'scaleX(-1)';
            }
            else if (nextX < startX - 120)
            {
                el.dataset.animDir = 1;
                el.style.transform = 'scaleX(1)';
            }
        }
        else if (type === 'bobY')
        {
            let startY = Number(el.dataset.startY) || 0;
            let nextY = y + (speed * dir);
            el.style.top = nextY + 'px';

            if (nextY > startY + 40)
            {
                el.dataset.animDir = -1;
            }
            else if (nextY < startY - 40)
            {
                el.dataset.animDir = 1;
            }
        }
    }

    requestAnimationFrame(runAnimations);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// animations.js

let animationsArrayOfObjects = [
{
    name: "leftAndRightAnim",
    descriptiveName: "LeftAndRight",
    category: "animation",
    description: "Moves Left and Right",
    timerName: "leftAndRightFlag"
},

{
    name: "upAndDownAnim",
    descriptiveName: "UpAndDown",
    category: "animation",
    description: "Moves Up and Down",
    timerName: "upAndDownFlag"
},

];

//----//

/*
{
    name: "name",
    descriptiveName: "descriptiveName",
    category: "category",
    description: "description"
},
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// animation_moving.js

let nameOfAnimationPlaying;

let buttonColor = "rgb(255, 0, 255)";

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// clearAnimation.js

function clearAnimation(whichInterval, whichName)
{
    playSound("sfx_blip_001", 1.0);

    ge(whichName).style.color = "rgb(255, 255, 255)";

    clearInterval(whichInterval);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// leftAndRightAnim.js

let leftAndRightFlag = false;

function leftAndRightAnim(whichId)
{
    if (leftAndRightFlag == false)
    {
        ge(whichId).style.left = ge(whichId).offsetLeft + 50 + "px";

        leftAndRightFlag = true;
    }

    else if (leftAndRightFlag == true)
    {
        ge(whichId).style.left = ge(whichId).offsetLeft - 50 + "px";

        leftAndRightFlag = false;
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// leftOrRightOnClick.js

let leftOrRightOnClickFlag = false;

function leftOrRightOnClick(whichId)
{
    ge(whichId).onclick = function()
    {
        if (leftOrRightOnClickFlag == false)
        {
            ge(whichId).style.left = ge(whichId).offsetLeft + 50 + "px";

            leftOrRightOnClickFlag = true;
        }

        else if (leftOrRightOnClickFlag == true)
        {
            ge(whichId).style.left = ge(whichId).offsetLeft - 50 + "px";

            leftOrRightOnClickFlag = false;
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// upAndDownAnim.js

let upAndDownAnimFlag = false;

function upAndDownAnim(whichId)
{
    if (upAndDownAnimFlag == false)
    {
        ge(whichId).style.top = ge(whichId).offsetTop + 50 + "px";

        upAndDownAnimFlag = true;
    }

    else if (upAndDownAnimFlag == true)
    {
        ge(whichId).style.top = ge(whichId).offsetTop - 50 + "px";

        upAndDownAnimFlag = false;
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// upAndDownOnClick.js

let upAndDownFlag = false;

function upAndDownOnClick(whichId)
{
    ge(whichId).onclick = function()
    {
        if (upAndDownFlag == false)
        {
            ge(whichId).style.top = ge(whichId).offsetTop + 50 + "px";

            upAndDownFlag = true;
        }

        else if (upAndDownFlag == true)
        {
            ge(whichId).style.top = ge(whichId).offsetTop - 50 + "px";

            upAndDownFlag = false;
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// fibn.js

// findIndexByName

function fibn(whichArray, whichName)
{
    let index = whichArray.findIndex(function(a)
    {
        return a.name === whichName
    });

    return index;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// sortByNameAndCategory.js

function sortByNameAndCategory(whichArray, whichDirection)
{
    whichArray.sort(function(a, b)
    {
        let nameA = a.name || '';
        let nameB = b.name || '';
        let catA = a.category || '';
        let catB = b.category || '';

        if (whichDirection === 'up')
        {
            return nameA.localeCompare(nameB) || catA.localeCompare(catB);
        }
        else if (whichDirection === 'down')
        {
            return nameB.localeCompare(nameA) || catB.localeCompare(catA);
        }
    });
}

function sortByNameAndCategory2(whichArray, whichDirection)
{
    whichArray.sort(function(a, b)
    {
        // ascending
        if (whichDirection === "up")
        {
            return a.name.localeCompare(b.name) || a.category.localeCompare(b.category);
        }
        // descending
        else if (whichDirection === "down")
        {
            return b.name.localeCompare(a.name) || b.category.localeCompare(a.category);
        }
    });
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// closeButton.js

function closeButton(whichId)
{
    let closeButton = ce("button");
    closeButton.textContent = "X";
    closeButton.className = "ourButton";
    closeButton.onclick = function()
    {
        ge(whichId).remove();
    };

    return closeButton;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// dialog.js

// play dialog over characters head at a certain rate
function dialog(whichId, whichArray, whichIndex, whichTime)
{
    setInterval(function()
    {
        comicBubbleTargetIdArrayOfObjects(whichId, whichArray, whichIndex);

        if (whichIndex < whichArray.length)
        {
            whichIndex += 1;
        }
        // repeat with else
        if (whichIndex == whichArray.length)
        {
            whichIndex = 0;
        }
    }, whichTime * 1000);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// greetingMessage.js

let greetingMessage = 
[
    {
        words: 'Hi',
    },

    {
        words: 'Howdy',
    },

    {
        words: 'How are you?',
    },
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// gym_room_002_dialog.js

let gym_room_002_dialog = [
{
    nameId: "ayan",
    words: "Hi",
},

{
    nameId: "maven",
    words: "When is the game?"
}

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// Topalian_Game_Engine.js

let idToMove;

let ourPlayer =
{
    x: 100,
    y: 100,
    speedMultiplier: 2,
    playerId: ge(idToMove),
    playerColor: "rgb(73, 100, 150)"
};

// Keyboard Letter Codes Being Pressed
let keyboard = { };
keyboard.UP = 87; // 87 is w, 38 is up arrow
keyboard.DOWN = 83; // 83 is s, 40 is down arrow
keyboard.LEFT = 65; // 65 is a, 37 is left arrow
keyboard.RIGHT = 68; // 68 is d, 39 is right arrow
keyboard.SHIFT = 16; // Shift Button

// camera Follows the Player
function cameraFollowsPlayer()
{
    if (ge(idToMove))
    {
        ge(idToMove).scrollIntoView({ block: "center", inline: "center" });
    }
}

function cameraStays()
{
    cameraFlag = "stay";
    ge(idToMove).scrollIntoView(true);
}

function theControls(e)
{
    // SPEED
    if (e.keyCode == 192) // tilda ~
    {
        ourPlayer.speedMultiplier = 0.5;

        cl('Speed 0.5');
    }

    // if (e.keyCode == 49 || e.keyCode == 97) // number 1, or numpad 1

    if (e.keyCode == 49) // number 1
    {
        ourPlayer.speedMultiplier = 1;

        cl('Speed 1');
    }

    if (e.keyCode == 50) // number 2
    {
        ourPlayer.speedMultiplier = 2;

        cl('Speed 2');
    }
    if (e.keyCode == 51) // number 3
    {
        ourPlayer.speedMultiplier = 5;

        cl('Speed 5');
    }
    if (e.keyCode == 52) // number 4
    {
        ourPlayer.speedMultiplier = 10;
        cl('Speed 10');
    }
    if (e.keyCode == 53) // number 5
    {
        ourPlayer.speedMultiplier = 15;

        cl('Speed 15');
    }

    let theKeyCode = e.keyCode || e.which;

    if (e.type === 'keydown')
    {
        keyboard[theKeyCode] = true;
    }
    else if (e.type === 'keyup')
    {
        keyboard[theKeyCode] = false;
    }
}

// character movement updating
function movePlayer(theX, theY)
{
    ourPlayer.x += (theX || 0) * ourPlayer.speedMultiplier;

    ourPlayer.y += (theY || 0) * ourPlayer.speedMultiplier;

    if (ge(idToMove))
    {
        ge(idToMove).style.left = ourPlayer.x + 'px';

        ge(idToMove).style.top = ourPlayer.y + 'px';
    }
}

// Player Controls
function playerMotion()
{
    if (keyboard[keyboard.LEFT])
    {
        movePlayer(-1, 0);

        // flip horizontal to face left (original image faces right)
        ge(idToMove).style.webkitTransform  = "scaleX(-1)";

        // ge(idToMove).src = "src/media/texture/model/LEFT_RIGHT.webp";

        // ge(idToMove).style.width = 100 + "px";
    }

    if (keyboard[keyboard.RIGHT])
    {
        movePlayer(1, 0);

        // flip horizontal to face right (original image faces right)
        ge(idToMove).style.webkitTransform  = "scaleX(1)";

        //ge(idToMove).src = "src/media/texture/model/LEFT_RIGHT.webp";

        //ge(idToMove).style.width = 100 + "px";
    }
    if (keyboard[keyboard.UP])
    {
        movePlayer(0, -1);

        //ge(idToMove).src = "src/media/texture/model/BACK.webp";

        //ge(idToMove).style.width = 150 + "px";
    }
    if (keyboard[keyboard.DOWN])
    {
        movePlayer(0, 1);

        //ge(idToMove).src = "src/media/texture/model/FRONT.webp";

        //ge(idToMove).style.width = 150 + "px";
    }
    if (keyboard[keyboard.LEFT] && keyboard[keyboard.SHIFT])
    {
        movePlayer(-2, 0);
    }
	if (keyboard[keyboard.RIGHT] && keyboard[keyboard.SHIFT])
    {
        movePlayer(2, 0);
    }
	if (keyboard[keyboard.UP] && keyboard[keyboard.SHIFT])
    {
        movePlayer(0, -2);
    }
	if (keyboard[keyboard.DOWN] && keyboard[keyboard.SHIFT])
    {
        movePlayer(0, 2);
    }
}

let cameraFlag = "follow"; // stay or follow

function updateWorld()
{
    if (ge(idToMove))
    {
        playerMotion();

        if (cameraFlag == "follow")
        {
            cameraFollowsPlayer();
        }
        else if (cameraFlag == "stay")
        {
            // Camera Stays
        }
    }

    requestAnimationFrame(updateWorld);
}

updateWorld();

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// makeDataArea.js

function makeDataArea()
{
    let mainDiv = ce("div");
    mainDiv.id = "dataDiv";
    mainDiv.title = 'makeDataArea()';
    mainDiv.style.position = "fixed";
    mainDiv.style.left = 300 + "px";
    mainDiv.style.top = 100 + "px";
    mainDiv.style.zIndex = 20;
    mainDiv.style.overflowY = "scroll";
    mainDiv.className = "mainDiv";
    mainDiv.oncontextmenu = function()
    {
        ge("dataDiv").remove();
    }
    ba(mainDiv);

    //-//

    let theTextArea = ce("textarea");
    theTextArea.style.height = 200 + "px";
    theTextArea.style.width = 400 + "px";
    theTextArea.style.color = "white";
    theTextArea.style.padding = 10 + "px";
    theTextArea.value = "Howdy";
    theTextArea.id = "data";
    theTextArea.style.backgroundColor = "black";
    theTextArea.style.borderStyle = "solid";
    theTextArea.style.borderWidth = 2 + "px";
    mainDiv.append(theTextArea);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// makeSelectorGalleryImages.js

function makeSelectorGalleryImages()
{
    let theImages = [];

    let whichArray = document.getElementsByTagName("img");

    for (let x = 0; x < whichArray.length; x++)
    {
        theImages.push(whichArray[x].getAttribute("src"));
    }

    // sortByNameAndCategory(everything, "up");

    let mainDiv = ce("div");
    mainDiv.id = "characterGalleryId";
    mainDiv.style.position = "fixed";
    mainDiv.style.left = 30 + "px";
    mainDiv.style.top = 30 + "px";
    mainDiv.style.width = 700 + "px";
    mainDiv.style.height = 300 + "px";
    mainDiv.style.zIndex = "10000";
    ba(mainDiv);

    //-//

    let subDiv = ce('div');
    subDiv.style.display = 'grid';
    subDiv.style.gridTemplateColumns = 'auto auto auto';
    subDiv.style.width = 700 + "px";
    subDiv.style.height = 300 + "px";
    subDiv.style.overflowY = "scroll";
    subDiv.style.backgroundColor = 'rgba(30, 30, 30, 0.9)';
    mainDiv.append(subDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.style.position = 'absolute';
    theCloseX.style.left = 0 + 'px';
    theCloseX.style.top = -2 + 'px';
    theCloseX.style.width = 25 + "px";
    theCloseX.style.height = 25 + "px";
    theCloseX.onmouseover = function()
    {
        hoverSound();
    };
    theCloseX.onclick = function()
    {
        ge("characterGalleryId").remove();
    };
    mainDiv.append(theCloseX);

    //-//

    for (let x = 0; x < theImages.length; x++)
    {
        let thePerson = ce("img");
        thePerson.className = "gridItemStyle";
        thePerson.src = theImages[x];
        thePerson.style.width = 100 + "px";
        thePerson.title = whichArray[x].id;
        thePerson.style.position = "relative";
        thePerson.style.left = 100 + "px";
        thePerson.style.top = 100 + "px";

        idToMove = theImages[x];

        //-//

        thePerson.onclick = function()
        {
            menuOptions(whichArray[x].id);

            idToMove = theImages[x];

            // closeMenu
            ge("characterGalleryId").remove();
        };
        subDiv.append(thePerson);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuAnimationIcons.js

// change these from local timer handlers
// to worldwide handles so they can be cleared

/*
menuAnimationIcons.js stores its setInterval handles inside local let variables (leftRightFlag, upDownFlag) inside onclick, so clicking the button stacks faster and faster timers that can never be stopped.
*/

function menuAnimationIcons(whichId)
{
    whichId = "menuDragFlagId";

    // if the menu exists, remove it
    if (ge(whichId))
    {
        ge(whichId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "absolute";
    mainDiv.style.left = 350 + "px";
    mainDiv.style.top = 100 + "px";
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
    mainDiv.className = "scrolling";
    mainDiv.id = whichId;
    mainDiv.style.zIndex = 10;
    mainDiv.style.float = "left";
    mainDiv.style.overflowY = "auto";
    mainDiv.style.padding = 10 + "px";
    mainDiv.style.borderRadius = 5 + "px";
    mainDiv.style.height = 100 + "px";
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge(whichId).remove();
    };
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = whichId + "()";
    mainDiv.append(subDiv);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "ANIMATION";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //-//

    let leftRightButton = ce("button");
    leftRightButton.textContent = "Left/Right";
    leftRightButton.onclick = function()
    {
        let leftRightFlag = setInterval(function()
        {
            leftAndRightAnim(idToMove);
        }, 2000);
    };
    leftRightButton.className = "ourButton";
    mainDiv.append(leftRightButton);

    //-//

    let upDownButton = ce("button");
    upDownButton.textContent = "Up/Down";
    upDownButton.onclick = function()
    {
        let upDownFlag = setInterval(function()
        {
            upAndDownAnim(idToMove);
        }, 2000);
    };
    upDownButton.className = "ourButton";
    mainDiv.append(upDownButton);

    //-//

    let theText = ce("div");
    theText.textContent = "Animation Style";
    theText.style.display = "block";
    //inline //block //none //inline-block
    mainDiv.append(theText);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuAnimationsArrayOfObjectsHere.js

function menuAnimationsArrayOfObjectsHere(whichArray, whichCategory)
{
    if (ge("menuLeftId"))
    {
        eraseByClass('menuLeftMain');
    }

    let mainDiv = ce("div");
    mainDiv.className = "menuLeftMain";
    mainDiv.style.position = "fixed";
    mainDiv.style.left = "250px";
    mainDiv.style.top = "0px";
    mainDiv.style.zIndex = 30;
    mainDiv.id = "menuLeftId";
    mainDiv.style.color = "rgb(100, 100, 100)";
    mainDiv.title = "menuAnimationsArrayOfObjectsHere()";
    ba(mainDiv);

    //-//

    let theDetails = ce("details");
    mainDiv.append(theDetails);

    //-//

    let theSummary = ce("summary");
    theSummary.onclick = function()
    {
        playSound("sfx_crystal_bell_001", 1.0);
    };
    theSummary.textContent = "";
    theDetails.append(theSummary);

    //-//

    let subDiv = ce("div");
    subDiv.className = "menuLeftSub";
    subDiv.style.float = "left";
    subDiv.style.overflowY = "scroll";
    subDiv.style.width = "750px";
    subDiv.style.height = "200px";
    subDiv.style.padding = "20px";

    //-//

    let counterButtons = 0;

    for (let x = 0; x < whichArray.length; x++)
    {
        if (whichArray[x].category == 'animation')
        {
            counterButtons++;

            let clearButton = ce("button");
            clearButton.className = "ourButton";
            clearButton.onclick = function() {
                clearAnimation(window[whichArray[x].timerName], whichArray[x].name);
            };
            clearButton.textContent = "Clear";
            subDiv.append(clearButton);

            //-//

            let animationButton = ce("button");
            animationButton.className = "ourButton tags";
            animationButton.setAttribute("gloss", whichArray[x].description);
            animationButton.id = whichArray[x].name;
            animationButton.textContent = whichArray[x].name + ' ' + whichArray[x].descriptiveName + ' ' + idToMove;

            animationButton.onclick = function()
            {
                window[whichArray[x].name](idToMove);
            };
            subDiv.append(animationButton);
        }

        subDiv.append(ce('br'));
    }

    theDetails.append(subDiv);
}

//----//

//menuAnimationsArrayOfObjectsHere(animationsArrayOfObjects, "animation");

//-----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuAnimationsArrayOfObjectsNICE.js

function menuAnimationsArrayOfObjectsNICE(whichArray, whichCategory)
{
    let theMenuId = "menuAnimationsArrayOfObjectsNICEId";

    // if the menu exists, remove it
    if (ge(theMenuId))
    {
        ge(theMenuId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "absolute";
    mainDiv.style.left = "300px";
    mainDiv.style.top = "40px";
    mainDiv.style.width = "730px";
    mainDiv.id = theMenuId;
    mainDiv.style.zIndex = 10;
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
    mainDiv.style.float = "left";
    mainDiv.style.overflowY = "auto";
    mainDiv.style.height = "100px";
    mainDiv.style.padding = "10px";
    mainDiv.style.borderRadius = "5px";
    mainDiv.className = "scrolling";
    ba(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge(theMenuId).remove();
    };
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = theMenuId + "()";
    mainDiv.append(subDiv);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "Play";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //-//

    let counterButtons = 0;

    for (let x = 0; x < whichArray.length; x++)
    {
        if (whichArray[x].category == 'animation')
        {
            counterButtons++;

            let clearButton = ce("button");
            clearButton.className = "ourButton";
            clearButton.onclick = function() {
                clearAnimation(window[whichArray[x].timerName], whichArray[x].name);
            };
            clearButton.textContent = "Clear";
            subDiv.append(clearButton);

            //-//

            let animationButton = ce("button");
            animationButton.className = "ourButton tags";
            animationButton.setAttribute("gloss", whichArray[x].description);
            animationButton.id = whichArray[x].name;
            animationButton.textContent = whichArray[x].name + ' ' + whichArray[x].descriptiveName + ' ' + idToMove;
            animationButton.onclick = function()
            {
                window[whichArray[x].name](idToMove);
            };
            subDiv.append(animationButton);
        }

        let lineBreak = ce("br");
        subDiv.append(lineBreak);
    }

    mainDiv.append(subDiv);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuBackground.js

let house_001 = [
    'src/media/texture/apartment_001/001.webp',
    'src/media/texture/apartment_002/001.webp'
];

function menuBackground(whichArray, whichId, whichSound)
{
    let menuId = "menuBackgroundId";

    // if the menu exists, remove it
    if (ge(menuId))
    {
        ge(menuId).remove();
    }

    //-//

    let mainDiv = ce("div");
    mainDiv.id = menuId;
    mainDiv.title = menuId;
    mainDiv.style.position = "absolute";
    mainDiv.style.left = 320 + "px";
    mainDiv.style.top = 35 + "px";
    mainDiv.style.width = 500 + "px";
    mainDiv.style.height = 100 + "px";
    mainDiv.style.padding = 10 + "px";
    mainDiv.style.borderRadius = 5 + "px";
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
    mainDiv.style.overflowY = "auto";
    mainDiv.style.scrollbarWidth = 'thin';
    mainDiv.style.float = "left";
    mainDiv.style.zIndex = 10;
    ba(mainDiv);

    //-//

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge(menuId).remove();
    } ;
    mainDiv.append(theCloseX);

    //----//

    let titleDiv = ce("div");
    titleDiv.textContent = "Backgrounds";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //----//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = "menuBackgroundId()";
    mainDiv.append(subDiv);

    //----//

    for (let x = 0; x < whichArray.length; x++)
    {
        let theButton = ce("button");

        // get the last part of the file path, meaning the name.extension
        theButton.textContent = whichArray[x].substring(whichArray[x].lastIndexOf('/') + 1);

        theButton.onclick = function()
        {
            eraseByClass("backgroundTiles");

            ge(whichId).src = whichArray[x];

            playSound(whichSound, 1.0);
        };

        theButton.className = "ourButton";

        subDiv.append(theButton);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuBgVideoFull.js

function menuBgVideoFull(whichArray)
{
    let theMenuId = "menuBackgroundMoviesHEREId";

    // if the menu exists, remove it
    if (ge(theMenuId))
    {
        ge(theMenuId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "fixed";
    mainDiv.style.left = 250 + "px";
    mainDiv.style.top = 25 + "px";
    mainDiv.id = "menuBackgroundId";
    mainDiv.style.zIndex = 10;
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
    mainDiv.style.height = 100 + "px";
    mainDiv.style.padding = 10 + "px";
    mainDiv.style.borderRadius = 5 + "px";
    mainDiv.className = "scrolling";
    mainDiv.id = theMenuId;
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge(theMenuId).remove();
    };

    mainDiv.append(theCloseX);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "BG Vids - Sized";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = theMenuId + "()";
    subDiv.style.display = "flex";
    subDiv.style.flexDirection = "column";
    mainDiv.append(subDiv);

    //-//

    for (let x = 0; x < whichArray.length; x++)
    {
        let theButton = ce("button");

        theButton.textContent = whichArray[x].name;

        theButton.onclick = function()
        {
            backgroundMovieCreate(movies, x);
        };

        theButton.className = "ourButton";
        theButton.style.textAlign = "left";
        subDiv.append(theButton);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuBgVideoSized.js

function menuBgVideoSized(whichArray)
{
    let theMenuId = "menuBgFullId";

    // if the menu exists, remove it
    if (ge(theMenuId))
    {
        ge(theMenuId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "fixed";
    mainDiv.style.left = 250 + "px";
    mainDiv.style.top = 25 + "px";
    mainDiv.id = "menuBackgroundId";
    mainDiv.style.zIndex = 10;
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
    mainDiv.style.height = 100 + "px";
    mainDiv.style.padding = 10 + "px";
    mainDiv.style.borderRadius = 5 + "px";
    mainDiv.className = "scrolling";
    mainDiv.id = theMenuId;
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge(theMenuId).remove();
    };

    mainDiv.append(theCloseX);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "BG Vids - Sized";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = theMenuId + "()";
    subDiv.style.display = "flex";
    subDiv.style.flexDirection = "column";
    mainDiv.append(subDiv);

    //-//

    for (let x = 0; x < whichArray.length; x++)
    {
        let theButton = ce("button");

        theButton.textContent = whichArray[x].name;

        theButton.onclick = function()
        {
            backgroundMovieCreateSize(movies, x);
        };

        theButton.className = "ourButton";
        theButton.style.textAlign = "left";
        subDiv.append(theButton);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuBottom.js

function bottomMenu()
{
    let mainDiv = ce("div");
    mainDiv.id = "bottomMenuId";
    mainDiv.className = 'interface';
    mainDiv.style.position = "fixed";
    mainDiv.style.bottom = 0 + "px";
    mainDiv.style.left = 0 + "px";
    //mainDiv.style.height = 50 + 'px';
    mainDiv.style.display = "flex";
    mainDiv.style.flexDirection = "column";
    mainDiv.style.zIndex = 10000;
    ba(mainDiv);

    //-//

    let subDiv = ce("div");
    mainDiv.append(subDiv);

    //-//

    let closeButton = ce("button");
    closeButton.textContent = "X";
    closeButton.setAttribute("gloss","Close");
    closeButton.className = "ourButton tags2";
    closeButton.onclick = function()
    {
        if (ge("bottomMenuId"))
        {
            clickSound();
            ge("bottomMenuId").remove();
        }
    };

    closeButton.onmouseover = function()
    {
        hoverSound();
    };

    subDiv.append(closeButton);

    //-//

    let selectorGalleryButton = ce("button");
    selectorGalleryButton.textContent = "Sel";
    selectorGalleryButton.setAttribute("gloss","Selection Gallery");
    selectorGalleryButton.className = "ourButton tags2";
    selectorGalleryButton.onclick = function()
    {
        clickSound();

        makeSelectorGalleryImages(currentScene, 'background');
    };

    selectorGalleryButton.onmouseover = function()
    {
        hoverSound();
    };

    subDiv.append(selectorGalleryButton);

    //-//

    let characterGalleryButton = ce("button");
    characterGalleryButton.textContent = "C";
    characterGalleryButton.setAttribute("gloss","Characters");
    characterGalleryButton.className = "ourButton tags2";
    characterGalleryButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryCharacters, 'character');
    };

    characterGalleryButton.onmouseover = function()
    {
        hoverSound();
    };

    subDiv.append(characterGalleryButton);

    //-//

    let characterGalleryArrayButton = ce("button");
    characterGalleryArrayButton.textContent = "CA";
    characterGalleryArrayButton.setAttribute("gloss","CharactersArray");
    characterGalleryArrayButton.className = "ourButton tags2";
    characterGalleryArrayButton.onclick = function()
    {
        clickSound();

        galleryMaker(galleryCharactersAOO, 'maven');

        //galleryMakerArray(galleryCharactersArray, 'character');
    };

    characterGalleryArrayButton.onmouseover = function()
    {
        hoverSound();
    };

    subDiv.append(characterGalleryArrayButton);

    //-//

    let headButton = ce("button");
    headButton.textContent = "H";
    headButton.setAttribute("gloss", "Heads");
    headButton.className = "ourButton tags2";
    headButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryHeads, 'head');
    };

    headButton.onmouseover = function()
    {
        hoverSound();
    };

    subDiv.append(headButton);

    //-//

    let bodyButton = ce("button");
    bodyButton.textContent = "B";
    bodyButton.setAttribute("gloss","Bodies");
    bodyButton.className = "ourButton tags2";
    bodyButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryBody, 'body');
    };

    bodyButton.onmouseover = function()
    {
        hoverSound();
    };

    subDiv.append(bodyButton);

    //-//

    let propButton = ce("button");
    propButton.textContent = "P";
    // propButton.title = "Props";
    propButton.setAttribute("gloss", "Props");
    propButton.className = "ourButton tags2";
    propButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryProps, 'props');
    };

    propButton.onmouseover = function()
    {
        hoverSound();
    };

    subDiv.append(propButton);

    //-//

    let bgGalleryButton = ce("button");
    bgGalleryButton.textContent = "BG";
    bgGalleryButton.setAttribute("gloss","Backgrounds");
    bgGalleryButton.className = "ourButton tags2";
    bgGalleryButton.onclick = function()
    {
        clickSound();
        galleryMaker(backgrounds, 'background');
    };

    bgGalleryButton.onmouseover = function()
    {
        hoverSound();
    };

    subDiv.append(bgGalleryButton);

    //-//

    let videoGalleryButton = ce("button");
    videoGalleryButton.setAttribute("gloss","video gallery");
    videoGalleryButton.className = "ourButton tags2";
    videoGalleryButton.textContent = "V";
    videoGalleryButton.onclick = function()
    {
        clickSound();
        galleryMakerVideos(everythingVideos, 'video');
    };

    videoGalleryButton.onmouseover = function()
    {
        hoverSound();
    };

    subDiv.append(videoGalleryButton);

    //-//

    // quickPrefs
    let quickPrefsButton = ce("button");
    quickPrefsButton.setAttribute("gloss","Quick Preferences");
    quickPrefsButton.className = "ourButton tags2";
    quickPrefsButton.textContent = "Pref";
    quickPrefsButton.onclick = function()
    {
        clickSound();

        if (ge("quickPrefs"))
        {
            alert("Quick Prefs\nis located at the bottom right\nof the screen");
        }
        else
        {
            alert("Quick Prefs menu\nwill be created at the\nbottom right of the screen");
        }
        menuQuickPrefs();
    };
    quickPrefsButton.onmouseover = function()
    {
        hoverSound();
    };
    subDiv.append(quickPrefsButton);

    //-//

    // inputButtons
    let inputButtons = ce("button");
    inputButtons.setAttribute("gloss","Input Buttons");
    inputButtons.className = "ourButton tags2";
    inputButtons.textContent = "Input";
    inputButtons.onmouseover = function()
    {
        hoverSound();
    };
    inputButtons.onclick = function()
    {
        clickSound();
        makeInputContainer('true');
    };
    subDiv.append(inputButtons);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuCameraDiv.js

// NON DETAILS VERSION OF MENU
function menuCameraDiv()
{
    // if menu exists, remove it
    if (ge("menuCameraDivId"))
    {
        ge("menuCameraDivId").remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "absolute";
    mainDiv.style.left = 300 + "px";
    mainDiv.style.top = 40 + "px";
    mainDiv.style.backgroundColor = "rgba(0,0,0,0.4)";
    mainDiv.className = "scrolling";
    mainDiv.id = "menuCameraDivId";
    mainDiv.style.zIndex = 10;
    mainDiv.style.float = "left";
    mainDiv.style.overflowY = "auto";
    mainDiv.style.padding = 10 + "px";
    mainDiv.style.borderRadius = 5 + "px";
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge("menuCameraDivId").remove();
    } ;
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = "menuSettings()";
    mainDiv.append(subDiv);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "Camera Type";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //-//

    let buttonFollow = ce("button");
    buttonFollow.textContent = "Follow";
    buttonFollow.onclick = function()
    {
        cameraFlag = "follow";
    };
    buttonFollow.className = "ourButton";
    mainDiv.append(buttonFollow);

    //-//

    let buttonStay = ce("button");
    buttonStay.textContent = "Stay";
    buttonStay.onclick = function()
    {
        cameraFlag = "stay";
    };

    buttonStay.className = "ourButton";
    mainDiv.append(buttonStay);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuCharacterChooserInput.js

// getFileName input box, bottom left of screen
function menuCharacterChooserInput()
{
    let theDiv = ce("div");
    theDiv.style.position = "fixed";
    theDiv.style.left = -82 + "px";
    theDiv.style.bottom = 30 + "px";
    theDiv.style.zIndex = 10000;
    theDiv.style.opacity = 0.5;
    ba(theDiv);

    //-//

    let theInputButton = ce("input");
    theInputButton.id = "theInput";
    theInputButton.onchange = function()
    {
        let theValue = ge("theInput").value;

        let theConvertedFileNameOutput = theValue.substring(12);

        let character = ce("img");

        let fields = theConvertedFileNameOutput.split(/[.]/);

        cl(fields);

        character.src = "src/media/texture/dragDrop" + "\/" + fields[0] + "." + fields.slice(-1)[0];

        character.id = theConvertedFileNameOutput;

        character.style.zIndex = 100;
        character.style.position = "absolute";
        character.style.left = 400 + "px";
        character.style.top = 400 + "px";
        character.style.width = 150 + "px";
        character.className = "characterStyle";
        character.oncontextmenu = function()
        {
            idToMove = character.id;

            menuOptions(idToMove);

            menuAnimationsArrayOfObjectsHere(animationsArrayOfObjects, "animation");

            // set the size value of the text area to the current value width of the object
            ge("sizeTextarea").value = Math.round(ge(idToMove).getBoundingClientRect().width);

            // set the positionX value of the text area to the current value width of the object
            ge("positionXTextarea").value = Math.round(ge(idToMove).getBoundingClientRect().left);

            // set value of positionX slider to current pos of object
            ge("positionSliderX").value = Math.round(ge(idToMove).getBoundingClientRect().left);

            //-//

            // set positionY value of text area to current value width of object
            ge("positionYTextarea").value = Math.round(ge(idToMove).getBoundingClientRect().top);

            // set value of positionY slider to current position of object
            ge("positionSliderY").value = Math.round(ge(idToMove).getBoundingClientRect().top);
        }
        character.ondragend = function()
        {
           dragEnd(idToMove);

           // set positionX value of text area to current value width of object
           ge("positionXTextarea").value = Math.round(ge(idToMove).getBoundingClientRect().left);

           // set value of positionX slider to current position of object
           ge("positionSliderX").value = ge(idToMove).getBoundingClientRect().left;

           // set positionY value of text area to current value height of object
           ge("positionYTextarea").value = Math.round(ge(idToMove).getBoundingClientRect().top);

           // set value of the positionX slider to current pos of object
           ge("positionSliderY").value = ge(idToMove).getBoundingClientRect().top;
        }
        ba(character);
    };

    theInputButton.type = "file";
    theInputButton.style.color = "rgb(100, 100, 100)";
    theDiv.append(theInputButton);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuCharacterTexture.js

function menuCharacterTexture(whichArray, whichId, menuName, whichSound, theX, theY)
{
    let theMenuId = "menuGifId";

    // if the menu exists, remove it
    if (ge(theMenuId))
    {
        ge(theMenuId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "absolute";
    mainDiv.style.left = 370 + "px";
    mainDiv.style.top = 400 + "px";
    mainDiv.style.width = 500 + "px";
    mainDiv.id = "menuBackgroundId";
    mainDiv.style.zIndex = 10;
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
    mainDiv.style.float = "left";
    mainDiv.style.overflowY = "auto";
    mainDiv.style.height = 100 + "px";
    mainDiv.style.padding = 10 + "px";
    mainDiv.style.borderRadius = 5 + "px";
    mainDiv.className = "scrolling";
    mainDiv.id = theMenuId;
    ba(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge(theMenuId).remove();
    };
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = theMenuId + "()";
    mainDiv.append(subDiv);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "Play";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //-//

    for (let x = 0; x < whichArray.length; x++)
    {
        let theButton = ce("button");

        theButton.textContent = whichArray[x].name;

        // get last part of file path, meaning name.extension
        //theButton.textContent = whichArray[x].substring(whichArray[x].lastIndexOf('/') + 1);

        theButton.onclick = function()
        {
            ge(whichId).src = whichArray[x].textureOffline;

            //ge(whichId).src = "texture\/model\/" + whichFolder + "\/" + whichSubFolder + "\/" + whichArray[x];

            playSound(whichSound, 1.0);
        };
        theButton.className = "ourButton";

        subDiv.append(theButton);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuDropDownMenu.js

function menuDropDownMenu(whichArray, whichId, menuName, whichSound, theX, theY)
{
    let theSelect = ce("select");
    theSelect.style.position = "fixed";
    theSelect.style.left = theX + "px";
    theSelect.style.bottom = theY + "px";
    theSelect.style.zIndex = 1000000;
    theSelect.className = "ourDropDown";
    theSelect.title = "menuDropDownMenu()";
    ba(theSelect);

    for (let x = 0; x < whichArray.length; x++)
    {
        let theOption = ce("option");
        theOption.text = whichArray[x].name;
        theOption.className = "tags";

        theOption.setAttribute("title", ""+whichArray[x].words+"");

        theOption.onclick = function()
        {
            playSound(whichSound, 1.0);

            comicBubbleTargetIdArrayOfObjects(whichId, greetings, x);
        };

        theSelect.append(theOption);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuGif.js

function menuGif(whichArray, whichId, menuName, whichSound, theX, theY)
{
    let theMenuId = "menuGifId";

    // if the menu exists, remove it
    if (ge(theMenuId))
    {
        ge(theMenuId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "absolute";
    mainDiv.style.left = 250 + "px";
    mainDiv.style.top = 25 + "px";
    mainDiv.id = "menuBackgroundId";
    mainDiv.style.zIndex = 10;
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
    mainDiv.style.float = "left";
    mainDiv.style.overflowY = "auto";
    mainDiv.style.padding =  '4px';
    mainDiv.style.borderRadius = 5 + "px";
    mainDiv.style.overflowY = "scroll";
    mainDiv.id = theMenuId;
    ba(mainDiv);

    //-//

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge(theMenuId).remove();
    };
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = theMenuId + "()";
    mainDiv.append(subDiv);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "Gif Menu";
    titleDiv.style.color = "rgb(255, 255, 255)";
    subDiv.append(titleDiv);

    //-//

    for (let x = 0; x < whichArray.length; x++)
    {
        let theButton = ce("button");

        theButton.textContent = whichArray[x].name;

        theButton.onclick = function()
        {
            ge(whichId).src = whichArray[x].textureOffline;

            ge("tvMovies").style.visibility = "hidden";

             clickSound();
             //playSound(whichSound, 1.0);
         };

        theButton.className = "ourButton";

        subDiv.append(theButton);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuGifs.js

let bgGifs = 
[
    {
        name: 'Trees Blowing',
        theUrl: 'src/media/texture/gif/treesBlowing.gif',
        theWidth: 400
    },

    {
        name: 'Beach Waves',
        theUrl: 'src/media/texture/gif/beachWaves.gif',
        theWidth: 400
    },

    {
        name: 'Ocean Waves',
        theUrl: 'src/media/texture/gif/ocean_waves.gif',
        theWidth: 500
    }
];

function menuGifs()
{
    let theMenuId = "menuGif";

    // if the menu exists, remove it
    if (ge(theMenuId))
    {
        ge(theMenuId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "absolute";
    mainDiv.style.left = 325 + "px";
    mainDiv.style.top = 100 + "px";
    mainDiv.id = "menuBackgroundId";
    mainDiv.style.zIndex = 10;
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
    mainDiv.style.float = "left";
    mainDiv.style.overflowY = "scroll";
    mainDiv.style.padding = '4px';
    mainDiv.style.borderRadius = 5 + "px";
    // mainDiv.className = "scrolling";
    mainDiv.id = theMenuId;
    ba(mainDiv);

    //-//

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onmouseover = function()
    {
        hoverSound();
    }
    theCloseX.onclick = function()
    {
        clickSound();
        ge(theMenuId).remove();
    };
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = theMenuId + "()";
    mainDiv.append(subDiv);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "Gif Backgrounds";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //-//

    let treesBlowingButton = ce("button");
    treesBlowingButton.textContent = "Trees Blowing";
    treesBlowingButton.className = "ourButton";
    treesBlowingButton.onmouseover = function()
    {
        hoverSound();
    }
    treesBlowingButton.onclick = function()
    {
        clickSound();

        if (ge('gifBackground'))
        {
            ge('gifBackground').remove();
        }

        let theImage = ce('img');
        theImage.id = 'gifBackground';
        theImage.src = bgGifs[fibn(bgGifs, 'Trees Blowing')].theUrl;
        theImage.style.position = 'absolute';
        theImage.style.left = 300 + 'px';
        theImage.style.top = 0 + 'px';
        theImage.style.width = bgGifs[fibn(bgGifs, 'Trees Blowing')].theWidth;
        ba(theImage);

        makeElementDraggable(theImage);
    };
    mainDiv.append(treesBlowingButton);

    //-//

    let beachWavesButton = ce("button");
    beachWavesButton.textContent = "Beach Waves";
    beachWavesButton.className = "ourButton";
    beachWavesButton.onmouseover = function()
    {
        hoverSound();
    }
    beachWavesButton.onclick = function()
    {
        clickSound();

        if (ge('gifBackground'))
        {
            ge('gifBackground').remove();
        }
        let theImage = ce('img');
        theImage.id = 'gifBackground';
        theImage.src = bgGifs[fibn(bgGifs, 'Beach Waves')].theUrl;
        theImage.style.position = 'absolute';
        theImage.style.left = 300 + 'px';
        theImage.style.top = 0 + 'px';
        theImage.style.width = bgGifs[fibn(bgGifs, 'Beach Waves')].theWidth + 'px';
        ba(theImage);

        makeElementDraggable(theImage);
    };
    mainDiv.append(beachWavesButton);

    //-//

    let oceanWavesButton = ce("button");
    oceanWavesButton.textContent = "Ocean Waves";
    oceanWavesButton.className = "ourButton";
    oceanWavesButton.onmouseover = function()
    {
        hoverSound();
    }
    oceanWavesButton.onclick = function()
    {
        clickSound();

        if (ge('gifBackground'))
        {
            ge('gifBackground').remove();
        }
        let theImage = ce('img');
        theImage.id = 'gifBackground';
        theImage.src = bgGifs[fibn(bgGifs, 'Ocean Waves')].theUrl;
        theImage.style.position = 'absolute';
        theImage.style.left = 300 + 'px';
        theImage.style.top = 0 + 'px';
        theImage.style.width = bgGifs[fibn(bgGifs, 'Ocean Waves')].theWidth + 'px';
        ba(theImage);

        makeElementDraggable(theImage);
    };
    mainDiv.append(oceanWavesButton);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuImageInfo.js

// NON DETAILS VERSION OF MENU
function menuImageInfo()
{
    let menuId = 'menuImageDataDivId';

    // if the menu exists, remove it
    if (ge(menuId))
    {
        ge(menuId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.id = menuId;
    mainDiv.title = menuId;
    mainDiv.style.position = "absolute";
    mainDiv.style.left = 300 + "px";
    mainDiv.style.top = 100 + "px";
    mainDiv.style.backgroundColor = "rgba(0,0,0,0.4)";
    mainDiv.style.overflowY = "scroll";
    mainDiv.style.zIndex = 10;
    mainDiv.style.float = "left";
    mainDiv.style.padding = '4px';
    mainDiv.style.borderRadius = 5 + "px";
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge("menuImageDataDivId").remove();
    };
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = "menuImageInfo()";
    mainDiv.append(subDiv);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "Image Info";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //-//

    let buttonStay = ce("button");
    buttonStay.textContent = "Info";
    buttonStay.onclick = function()
    {
        if (!(ge("dataDiv")))
        {
            makeDataArea();
        }

        getImageInfo();
    };

    buttonStay.className = "ourButton";
    mainDiv.append(buttonStay);
}

function needed()
{
    makeDataArea();
    getImageInfo();
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuMain.js

function menuMain()
{
    let topContainer = ce('div');
    topContainer.className = 'interface';
    topContainer.style.overflowY = 'auto';
    topContainer.style.position = 'fixed';
    topContainer.style.left = '185px';
    topContainer.style.top = '0px';
    topContainer.style.zIndex = 6;
    topContainer.style.cursor = 'pointer';
    ba(topContainer);

    //-//

    let mainDetails = ce('details');
    topContainer.append(mainDetails);

    let mainSummary = ce('summary');
    mainSummary.textContent = 'Options';
    mainSummary.onclick = function()
    {
        clickSound();
    };
    mainDetails.append(mainSummary);

    //-//

    let mainDiv = ce('div');
    mainDiv.style.width = '445px';
    mainDiv.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
    mainDiv.style.color = 'rgb(255, 255, 255)';
    mainDetails.append(mainDiv);

    //-//

    let subDiv = ce('div');
    mainDiv.append(subDiv);

    //-//

    let galleryDetails = ce('details');
    subDiv.append(galleryDetails);

    let gallerySummary = ce('summary');
    gallerySummary.textContent = 'Galleries';
    gallerySummary.onclick = function()
    {
        clickSound();
    };
    galleryDetails.append(gallerySummary);

    //-//

    let galleryComponentsBtn = ce('button');
    galleryComponentsBtn.textContent = 'ELECTRONICS';
    galleryComponentsBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryComponentsBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryComponents);
    };
    galleryDetails.append(galleryComponentsBtn);

    //-//

    let galleryJetsBtn = ce('button');
    galleryJetsBtn.textContent = 'JETS';
    galleryJetsBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryJetsBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryJets);
    };
    galleryDetails.append(galleryJetsBtn);

    //-//

    let galleryTanksBtn = ce('button');
    galleryTanksBtn.textContent = 'TANKS';
    galleryTanksBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryTanksBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryTanks);
    };
    galleryDetails.append(galleryTanksBtn);

    //-//

    let galleryArtilleryBtn = ce('button');
    galleryArtilleryBtn.textContent = 'ARTILLERY';
    galleryArtilleryBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryArtilleryBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryArtillery);
    };
    galleryDetails.append(galleryArtilleryBtn);

    //-//

    let galleryDronesMilitaryBtn = ce('button');
    galleryDronesMilitaryBtn.textContent = 'Drones Military';
    galleryDronesMilitaryBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryDronesMilitaryBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryDronesMilitary);
    };
    galleryDetails.append(galleryDronesMilitaryBtn);

    //-//

    let galleryHumveeBtn = ce('button');
    galleryHumveeBtn.textContent = 'Humvees';
    galleryHumveeBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryHumveeBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryHumvees);
    };
    galleryDetails.append(galleryHumveeBtn);

    //-//

    let galleryJeepsBtn = ce('button');
    galleryJeepsBtn.textContent = 'Jeeps';
    galleryJeepsBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryJeepsBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryJeeps);
    };
    galleryDetails.append(galleryJeepsBtn);

    //-//

    let galleryMilitaryMalesBtn = ce('button');
    galleryMilitaryMalesBtn.textContent = 'Military Males';
    galleryMilitaryMalesBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryMilitaryMalesBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryMilitaryMales);
    };
    galleryDetails.append(galleryMilitaryMalesBtn);

    //-//

    let galleryYachtsBtn = ce('button');
    galleryYachtsBtn.textContent = 'YACHTS';
    galleryYachtsBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryYachtsBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryYachts);
    };
    galleryDetails.append(galleryYachtsBtn);

    //-//

    let galleryDesksBtn = ce('button');
    galleryDesksBtn.textContent = 'DESKS';
    galleryDesksBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryDesksBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryDesks);
    };
    galleryDetails.append(galleryDesksBtn);

    //-//

    let galleryTablesBtn = ce('button');
    galleryTablesBtn.textContent = 'TABLES';
    galleryTablesBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryTablesBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryTables);
    };
    galleryDetails.append(galleryTablesBtn);

    //-//

    let galleryPeopleBtn = ce('button');
    galleryPeopleBtn.textContent = 'PEOPLE';
    galleryPeopleBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryPeopleBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryPeople);
    };
    galleryDetails.append(galleryPeopleBtn);

    //-//

    let galleryCharactersBtn = ce('button');
    galleryCharactersBtn.textContent = 'CHARACTERS';
    galleryCharactersBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryCharactersBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryCharacters);
    };
    galleryDetails.append(galleryCharactersBtn);

    //-//

    let galleryHeadsBtn = ce('button');
    galleryHeadsBtn.textContent = 'HEADS';
    galleryHeadsBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryHeadsBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryHeads);
    };
    galleryDetails.append(galleryHeadsBtn);

    //-//

    let galleryBodyBtn = ce('button');
    galleryBodyBtn.textContent = 'BODY';
    galleryBodyBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryBodyBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryBody);
    };
    galleryDetails.append(galleryBodyBtn);

    //-//

    let galleryPropsBtn = ce('button');
    galleryPropsBtn.textContent = 'PROPS';
    galleryPropsBtn.onmouseover = function()
    {
        hoverSound();
    };
    galleryPropsBtn.onclick = function()
    {
        clickSound();

        galleryMaker(galleryProps);
    };
    galleryDetails.append(galleryPropsBtn);

    //----//

    let tvDetails = ce('details');
    subDiv.append(tvDetails);

    let tvSummary = ce('summary');
    tvSummary.textContent = 'TV Options';
    tvSummary.onclick = function()
    {
        clickSound();
    };
    tvDetails.append(tvSummary);

    let tvLoopBtn = ce('button');
    tvLoopBtn.textContent = 'TV Loop';
    tvLoopBtn.onmouseover = function()
    {
        hoverSound();
    };
    tvLoopBtn.onclick = function()
    {
        clickSound();
        menuTvLoop();
    };
    tvDetails.append(tvLoopBtn);

    //-//

    let tvGifBtn = ce('button');
    tvGifBtn.textContent = 'TV Gif Menu';
    tvGifBtn.onmouseover = function()
    {
        hoverSound();
    };
    tvGifBtn.onclick = function()
    {
        clickSound();
        menuGif(gifsLand, 'prop_tv_screen_dark', 'TV Programs', 'sfx_warp_001', 250, 0);
    };
    tvDetails.append(tvGifBtn);

    //-//

    let tvMovieBtn = ce('button');
    tvMovieBtn.textContent = 'TV Video';
    tvMovieBtn.onmouseover = function()
    {
        hoverSound();
    };
    tvMovieBtn.onclick = function()
    {
        clickSound();
        menuPlayMovie();
    };
    tvDetails.append(tvMovieBtn);

    //----//

    let bgDetails = ce('details');
    subDiv.append(bgDetails);

    let bgSummary = ce('summary');
    bgSummary.textContent = 'BG Videos';
    bgSummary.onclick = function()
    {
        clickSound();
    };
    bgDetails.append(bgSummary);

    let bgVidsFullBtn = ce('button');
    bgVidsFullBtn.textContent = 'BG Vids Full';
    bgVidsFullBtn.onmouseover = function()
    {
        hoverSound();
    };
    bgVidsFullBtn.onclick = function()
    {
        clickSound();
        menuBgVideoFull(movies);
    };
    bgDetails.append(bgVidsFullBtn);

    //-//

    let bgVidsSizedBtn = ce('button');
    bgVidsSizedBtn.textContent = 'BG Vids Sized';
    bgVidsSizedBtn.onmouseover = function()
    {
        hoverSound();
    };
    bgVidsSizedBtn.onclick = function()
    {
        clickSound();
        menuBgVideoSized(movies);
    };
    bgDetails.append(bgVidsSizedBtn);

    //----//

    let otherDetails = ce('details');
    subDiv.append(otherDetails);

    let otherSummary = ce('summary');
    otherSummary.textContent = 'Other';
    otherSummary.onclick = function()
    {
        clickSound();
    };
    otherDetails.append(otherSummary);

    let inputDragBtn = ce('button');
    inputDragBtn.textContent = 'Input Drag from Drag Folder';
    inputDragBtn.onmouseover = function()
    {
        hoverSound();
    };
    inputDragBtn.onclick = function()
    {
        clickSound();
        menuCharacterChooserInput();
    };
    otherDetails.append(inputDragBtn);

    //-//

    let zoomBtn = ce('button');
    zoomBtn.textContent = 'Zoom';
    zoomBtn.onmouseover = function()
    {
        hoverSound();
    };
    zoomBtn.onclick = function()
    {
        clickSound();
        menuZoom();
    };
    otherDetails.append(zoomBtn);

    //-//

    let mouseInfoToggle = false;

    let mouseInfoBtn = ce('button');
    mouseInfoBtn.textContent = 'Mouse Info';
    mouseInfoBtn.onmouseover = function()
    {
        hoverSound();
    };
    mouseInfoBtn.onclick = function()
    {
        // click sound
        clickSound();

        if (mouseInfoToggle == false)
        {
            hideMouseInfo();
            cl("hideMouseInfo");
            mouseInfoBtn.style.fontWeight = 'normal';
            mouseInfoToggle = true;
        }
        else
        {
            mousePositionShow();
            cl("mousePositionShow");
            mouseInfoBtn.style.fontWeight = 'bold';
            mouseInfoToggle = false;
        }
    };
    otherDetails.append(mouseInfoBtn);

    //-//

    let menuAnimBtn = ce('button');
    menuAnimBtn.textContent = 'Animation';
    menuAnimBtn.onmouseover = function()
    {
        hoverSound();
    };
    menuAnimBtn.onclick = function()
    {
        clickSound();
        menuAnimationIcons();
    };
    otherDetails.append(menuAnimBtn);

    //-//

    let menuCamBtn = ce("button");
    menuCamBtn.textContent = "CAMERA - Follow or Stay";
    menuCamBtn.title = "menuCameraDiv";
    menuCamBtn.onmouseover = function()
    {
        hoverSound();
    };
    menuCamBtn.onclick = function()
    {
        clickSound();
        menuCameraDiv();
    };
    otherDetails.append(menuCamBtn);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuMoveRandomPlaces.js

function menuMoveRandomPlaces(whichId)
{
    let menuId = "menuMoveRandomPlaces";

    // if the menu exists, remove it
    if (ge(menuId))
    {
        ge(menuId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "fixed";
    mainDiv.style.left = 350 + "px";
    mainDiv.style.top = 0 + "px";
    mainDiv.style.backgroundColor = "rgba(0,0,0,0.4)";
    mainDiv.className = "scrolling";
    mainDiv.id = menuId;
    mainDiv.style.zIndex = 10;
    mainDiv.style.float = "left";
    mainDiv.style.overflowY = "auto";
    mainDiv.style.padding = 10 + "px";
    mainDiv.style.borderRadius = 5 + "px";
    mainDiv.style.height = 100 + "px";
    ba(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge(menuId).remove();
    } ;
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = "random";
    mainDiv.append(subDiv);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "Move Random Places";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //-//

    let textareaRandomPlacesX = ce("textarea");
    textareaRandomPlacesX.id = "textareaRandomPlacesX";
    textareaRandomPlacesX.onkeyup = function()
    {
        let theAmount = ge("textareaRandomPlacesX").value;
    };

    mainDiv.append(textareaRandomPlacesX);

    //-//

    let buttonRandomPlacesX = ce("button");
    buttonRandomPlacesX.textContent = "X";
    buttonRandomPlacesX.onclick = function()
    {
        moveRandomPlacesX(ge("textareaRandomPlacesX").value);
    };
    buttonRandomPlacesX.className = "ourButton";
    mainDiv.append(buttonRandomPlacesX);

    //-//

    let buttonRandomPlacesY = ce("button");
    buttonRandomPlacesY.textContent = "Y";
    buttonRandomPlacesY.onclick = function()
    {
        moveRandomPlacesY(ge("textareaRandomPlacesX").value);
    };
    buttonRandomPlacesY.className = "ourButton";
    mainDiv.append(buttonRandomPlacesY);

    //-//

    let buttonInRow = ce("button");
    buttonInRow.textContent = "Row";
    buttonInRow.onclick = function()
    {
        moveCharactersInARow();
    };
    buttonInRow.className = "ourButton";
    mainDiv.append(buttonInRow);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuOptions.js

/*
menuOptions.js & setMenuOptionsValues.js: Both mainDiv and thePanel receive id = 'menuOptionsId'; posXInput.oninput passes + 'px' into a <input type="range"> slider (which rejects 'px'); and setMenuOptionsValues.js looks for rotateSlider, hueSetInput, and saturateInput, whereas menuOptions.js creates rotationSlider, hueInput, and saturationInput.
*/

function menuOptions(whichId)
{
    let menuId = 'menuOptionsId';

    //-//

    // if menu exists
    if (ge(menuId))
    {
        // remove menu
        ge(menuId).remove();
    }

    //-//

    let mainDiv = ce("div");
    mainDiv.id = menuId;
    mainDiv.style.position = "absolute";
    mainDiv.style.right = 0 + "px";
    mainDiv.style.top = 50 + "px";
    mainDiv.style.width = 235 + 'px';
    mainDiv.style.zIndex = 9000;
    mainDiv.style.fontSize = '14px';
    ba(mainDiv);

    //-//

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = 'ourButton';
    theCloseX.style.position = 'absolute';
    theCloseX.style.right = 20 + 'px';
    theCloseX.style.top = 0 + 'px';
    theCloseX.style.zIndex = 9001;
    theCloseX.onclick = function()
    {
        ge(menuId).remove();

        eraseByClass("quickOptionsButtons");
    };
    mainDiv.append(theCloseX);

    //-//

    let thePanel = ce("div");
    thePanel.id = menuId;
    thePanel.style.height = '250px';
    thePanel.className = 'panel';
    mainDiv.append(thePanel);

    //-//

    let idOfCharacterChosen = ce('div');
    idOfCharacterChosen.textContent = whichId;
    idOfCharacterChosen.style.fontWeight = 'bold';
    idOfCharacterChosen.style.textAlign = 'center';
    idOfCharacterChosen.style.fontSize = '15px';
    thePanel.append(idOfCharacterChosen);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let removeButton = ce('button');
    removeButton.id = 'removeButton';
    removeButton.className = 'ourButton';
    removeButton.textContent = 'Remove';
    removeButton.style.display = 'flex';
    removeButton.style.justify = 'center';
    removeButton.style.margin = 'auto';
    removeButton.onmouseover = function()
    {
        hoverSound();
    };
    removeButton.onclick = function()
    {
        clickSound();
        removeOne(whichId);
    };
    thePanel.append(removeButton);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let layerLabel = ce('div');
    layerLabel.textContent = 'Layer';
    thePanel.append(layerLabel);

    //-//

    let zIndexInput = ce('input');
    zIndexInput.type = 'number';
    zIndexInput.id = 'zIndexInput';
    zIndexInput.onkeyup = function()
    {
        ge(whichId).style.zIndex = zIndexInput.value;
    };
    zIndexInput.oninput = function()
    {
        inputSound();

        ge(whichId).style.zIndex = zIndexInput.value;
    };
    thePanel.append(zIndexInput);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let sizeOutputDiv = ce('div');
    sizeOutputDiv.textContent = 'Size';
    thePanel.append(sizeOutputDiv);

    //-//

    let sizeInput = ce('input');
    sizeInput.type = 'number';
    sizeInput.id = 'sizeInput';
    sizeInput.onmouseover = function()
    {
        hoverSound();
    };
    sizeInput.oninput = function()
    {
        inputSound();

        // size element
        ge(whichId).style.width = sizeInput.value + 'px';

        // update sizeSlider
        ge('sizeSlider').value = sizeInput.value;
    };
    thePanel.append(sizeInput);

    //-//

    let sizeSlider = ce('input');
    sizeSlider.type = 'range';
    sizeSlider.id = 'sizeSlider';
    sizeSlider.min = 0;
    sizeSlider.max = 2000;
    sizeSlider.onmouseover = function()
    {
        hoverSound();
    };
    sizeSlider.oninput = function()
    {
        inputSound();

        // size element
        ge(whichId).style.width = ge('sizeSlider').value + 'px';

        // update sizeInput
        ge('sizeInput').value = sizeSlider.value;
    };
    sizeSlider.onmousedown = function()
    {
        ge(menuId).style.opacity = 0.5;
    };
    sizeSlider.onmouseup = function()
    {
        ge(menuId).style.opacity = 1.0;
    };
    thePanel.append(sizeSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let posXLabel = ce('div');
    posXLabel.textContent = 'Pos X';
    thePanel.append(posXLabel);

    //-//

    let posXInput = ce('input');
    posXInput.type = 'number';
    posXInput.id = 'posXInput';
    posXInput.onmouseover = function()
    {
        hoverSound();
    };
    posXInput.oninput = function()
    {
        inputSound();

        // position element
        ge(whichId).style.left = posXInput.value + 'px';

        // update posXSlider
        ge('posXSlider').value = posXInput.value + 'px';
    };
    thePanel.append(posXInput);

    //-//

    let posXSlider = ce('input');
    posXSlider.type = 'range';
    posXSlider.id = 'posXSlider';
    posXSlider.min = -500;
    posXSlider.max = 500;
    posXSlider.onmouseover = function()
    {
        hoverSound();
    };
    posXSlider.oninput = function()
    {
        inputSound();

        // position element
        ge(whichId).style.left = posXSlider.value + 'px';

        // update posXInput
        ge('posXInput').value = posXSlider.value;
    };
    thePanel.append(posXSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let posYLabel = ce('div');
    posYLabel.textContent = 'Pos Y';
    thePanel.append(posYLabel);

    //-//

    let posYInput = ce('input');
    posYInput.type = 'number';
    posYInput.id = 'posYInput';
    posYInput.onmouseover = function()
    {
        hoverSound();
    };
    posYInput.oninput = function()
    {
        inputSound();

        // position element
        ge(whichId).style.top = posYInput.value + 'px';

        // update posYSlider
        ge('posYSlider').value = posYInput.value;
    };
    thePanel.append(posYInput);

    //-//

    let posYSlider = ce('input');
    posYSlider.id = 'posYSlider';
    posYSlider.type = 'range';
    posYSlider.min = -500;
    posYSlider.max = 500;
    posYSlider.onmouseover = function()
    {
        inputSound();
    };
    posYSlider.oninput = function()
    {
        inputSound();

        // position element
        ge(whichId).style.top = posYSlider.value + 'px';

        // update posYInput
        ge('posYInput').value = posYSlider.value;
    };
    thePanel.append(posYSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let rotationLabel = ce('div');
    rotationLabel.textContent = 'Rotation';
    thePanel.append(rotationLabel);

    //-//

    let rotationInput = ce('input');
    rotationInput.type = 'number';
    rotationInput.id = 'rotationInput';
    rotationInput.style.width = 100 + 'px';
    rotationInput.onmouseover = function()
    {
        hoverSound();
    };
    rotationInput.oninput = function()
    {
        inputSound();

        ge(whichId).style.zIndex = zIndexInput.value;

        // rotate element
        ge(whichId).style.rotate = rotationInput.value + "deg";

        // update rotationSlider
        ge('rotationSlider').value = rotationInput.value;
    };
    thePanel.append(rotationInput);

    //-//

    let rotationSlider = ce('input');
    rotationSlider.type = 'range';
    rotationSlider.id = 'rotationSlider';
    rotationSlider.min = 0;
    rotationSlider.max = 360;
    rotationSlider.className = 'slider';
    rotationSlider.oninput = function()
    {
        inputSound();

        ge(whichId).style.rotate = rotationSlider.value + "deg";

        // update rotationInput
        ge('rotationInput').value = rotationSlider.value;
    };
    thePanel.append(rotationSlider);

    //-//

    thePanel.append(ce('br'));

    //-//

    let rotation0Button = ce('button');
    rotation0Button.id = 'rotation0Button';
    rotation0Button.className = 'ourButton';
    rotation0Button.textContent = '0';
    rotation0Button.onmouseover = function()
    {
        hoverSound();
    };
    rotation0Button.onclick = function()
    {
        inputSound();

        // rotate element
        ge(whichId).style.rotate = 0 + "deg";

        // update rotationInput
        ge('rotationInput').value = 0;

        // update rotationSlider
        ge('rotationSlider').value = 0;
    };
    thePanel.append(rotation0Button);

    //-//

    let rotation45Button = ce('button');
    rotation45Button.id = 'rotation45Button';
    rotation45Button.className = 'ourButton';
    rotation45Button.textContent = '45';
    rotation45Button.onmouseover = function()
    {
        hoverSound();
    };
    rotation45Button.onclick = function()
    {
        inputSound();

        ge(whichId).style.rotate = 45 + "deg";

        // update rotationInput
        ge('rotationInput').value = 45;

        // update rotationSlider
        ge('rotationSlider').value = 45;
    };
    thePanel.append(rotation45Button);

    //-//

    let rotation90Button = ce('button');
    rotation90Button.id = 'rotation90Button';
    rotation90Button.className = 'ourButton';
    rotation90Button.textContent = '90';
    rotation90Button.onmouseover = function()
    {
        hoverSound();
    };
    rotation90Button.onclick = function()
    {
        inputSound();

        ge(whichId).style.rotate = 90 + "deg";

        // update rotationInput
        ge('rotationInput').value = 90;

        // update rotationSlider
        ge('rotationSlider').value = 90;
    };
    thePanel.append(rotation90Button);

    //-//

    let rotation180Button = ce('button');
    rotation180Button.id = 'rotation180Button';
    rotation180Button.className = 'ourButton';
    rotation180Button.textContent = '180';
    rotation180Button.onmouseover = function()
    {
        hoverSound();
    };
    rotation180Button.onclick = function()
    {
        inputSound();

        ge(whichId).style.rotate = 180 + "deg";

        // update rotationInput
        ge('rotationInput').value = 180;

        // update rotationSlider
        ge('rotationSlider').value = 180;
    };
    thePanel.append(rotation180Button);

    //-//

    let rotation270Button = ce('button');
    rotation270Button.id = 'rotation270Button';
    rotation270Button.className = 'ourButton';
    rotation270Button.textContent = '270';
    rotation270Button.onmouseover = function()
    {
        hoverSound();
    };
    rotation270Button.onclick = function()
    {
        inputSound();

        ge(whichId).style.rotate = 270 + "deg";

        // update rotationInput
        ge('rotationInput').value = 270;

        // update rotationSlider
        ge('rotationSlider').value = 270;
    };
    thePanel.append(rotation270Button);

    //-//

    thePanel.append(ce('br'));

    //-//

    let flipTLButton = ce('button');
    flipTLButton.textContent = 'FlipTL';
    flipTLButton.onmouseover = function()
    {
        hoverSound();
    };
    flipTLButton.onclick = function()
    {
        inputSound();

        ge(whichId).style.transform = 'scaleX(-1)';
    };
    flipTLButton.className = 'ourButton';
    thePanel.append(flipTLButton);

    //-//

    let flipTRButton = ce('button');
    flipTRButton.textContent = 'FlipTR';
    flipTRButton.onmouseover = function()
    {
        hoverSound();
    };
    flipTRButton.onclick = function()
    {
        inputSound();

        ge(whichId).style.transform = 'scaleX(1)';
    };
    flipTRButton.className = 'ourButton';
    thePanel.append(flipTRButton);

    //-//

    let flipBLButton = ce('button');
    flipBLButton.textContent = 'FlipBL';
    flipBLButton.onmouseover = function()
    {
        hoverSound();
    };
    flipBLButton.onclick = function()
    {
        inputSound();

        ge(whichId).style.transform = 'scaleX(-1) scaleY(-1)';
    };
    flipBLButton.className = 'ourButton';
    thePanel.append(flipBLButton);

    //-//

    let flipBRButton = ce('button');
    flipBRButton.textContent = 'FlipBR';
    flipBRButton.onmouseover = function()
    {
        hoverSound();
    };
    flipBRButton.onclick = function()
    {
        inputSound();

        ge(whichId).style.transform = 'scaleX(1) scaleY(-1)';
    };
    flipBRButton.className = 'ourButton';
    thePanel.append(flipBRButton);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let opacityLabel = ce('div');
    opacityLabel.textContent = 'Opacity';
    thePanel.append(opacityLabel);

    //-//

    let opacityInput = ce('input');
    opacityInput.type = 'number';
    opacityInput.id = 'opacityInput';
    opacityInput.min = 0;
    opacityInput.max = 1;
    opacityInput.step = 0.1;
    opacityInput.oninput = function()
    {
        inputSound();

        // opacity of element
        ge(whichId).style.opacity = opacityInput.value;

        // update opacitySlider
        ge('opacitySlider').value = opacityInput.value;
    };
    thePanel.append(opacityInput);

    //-//

    let opacitySlider = ce('input');
    opacitySlider.id = 'opacitySlider';
    opacitySlider.type = 'range';
    opacitySlider.min = 0.0;
    opacitySlider.max = 1.0;
    opacitySlider.step = 0.1;
    opacitySlider.oninput = function()
    {
        inputSound();

        // opacity of element
        ge(whichId).style.opacity = opacitySlider.value;

        // update opacityInput
        ge('opacityInput').value = opacitySlider.value;
    };
    thePanel.append(opacitySlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let contrastLabel = ce('div');
    contrastLabel.textContent = 'Contrast';
    thePanel.append(contrastLabel);

    //-//

    let contrastInput = ce('input');
    contrastInput.id = 'contrastInput';
    contrastInput.type = 'number';
    contrastInput.min = 0;
    contrastInput.max = 100;
    contrastInput.step = 0.1;
    contrastInput.value = 1;
    contrastInput.oninput = function()
    {
        inputSound();

        // update contrastSlider
        ge('contrastSlider').value = contrastInput.value;

        setFilters(whichId);
    };
    thePanel.append(contrastInput);

    //-//

    let contrastSlider = ce('input');
    contrastSlider.id = 'contrastSlider';
    contrastSlider.type = 'range';
    contrastSlider.min = 0;
    contrastSlider.max = 100;
    contrastSlider.step = 0.1;
    contrastSlider.value = 1.0;
    contrastSlider.oninput = function()
    {
        inputSound();

        // update contrastInput
        ge('contrastInput').value = contrastSlider.value;

        setFilters(whichId);
    };
    thePanel.append(contrastSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let brightnessLabel = ce('div');
    brightnessLabel.textContent = 'Brightness';
    thePanel.append(brightnessLabel);

    //-//

    let brightnessInput = ce('input');
    brightnessInput.id = 'brightnessInput';
    brightnessInput.type = 'number';
    brightnessInput.min = 0;
    brightnessInput.max = 100;
    brightnessInput.step = 0.1;
    brightnessInput.value = 1;
    brightnessInput.oninput = function()
    {
        inputSound();

        // update brightnessSlider
        ge('brightnessSlider').value = brightnessInput.value;

        setFilters(whichId);
    };
    thePanel.append(brightnessInput);

    //-//

    let brightnessSlider = ce('input');
    brightnessSlider.id = 'brightnessSlider';
    brightnessSlider.type = 'range';
    brightnessSlider.min = 0;
    brightnessSlider.max = 100;
    brightnessSlider.step = 0.1;
    brightnessSlider.value = 1;
    brightnessSlider.oninput = function()
    {
        inputSound();

        // update the brightnessInput
        ge('brightnessInput').value = brightnessSlider.value;

        setFilters(whichId);
    };
    thePanel.append(brightnessSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let hueLabel = ce('div');
    hueLabel.textContent = 'Hue';
    thePanel.append(hueLabel);

    //-//

    let hueInput = ce('input');
    hueInput.id = 'hueInput';
    hueInput.type = 'number';
    hueInput.min = 0;
    hueInput.max = 100;
    hueInput.step = 0.1;
    hueInput.value = 0;
    hueInput.oninput = function()
    {
        inputSound();

        // update the hueSlider
        ge('hueSlider').value = hueInput.value;

        setFilters(whichId);
    };
    thePanel.append(hueInput);

    //-//

    let hueSlider = ce('input');
    hueSlider.id = 'hueSlider';
    hueSlider.type = 'range';
    hueSlider.min = 0;
    hueSlider.max = 100;
    hueSlider.step = 0.1;
    hueSlider.value = 0;
    hueSlider.oninput = function()
    {
        inputSound();

        // update the hueInput
        ge('hueInput').value = hueSlider.value;

        setFilters(whichId);
    };
    thePanel.append(hueSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let saturationLabel = ce('div');
    saturationLabel.textContent = 'Saturation';
    thePanel.append(saturationLabel);

    //-//

    let saturationInput = ce('input');
    saturationInput.type = 'number';
    saturationInput.id = 'saturationInput';
    saturationInput.min = 0;
    saturationInput.max = 100;
    saturationInput.step = 0.1;
    saturationInput.value = 1;
    saturationInput.oninput = function()
    {
        inputSound();

        // update the saturationSlider
        ge('saturationSlider').value = saturationInput.value;

        setFilters(whichId);
    };
    thePanel.append(saturationInput);

    //-//

    let saturationSlider = ce('input');
    saturationSlider.id = 'saturationSlider';
    saturationSlider.type = 'range';
    saturationSlider.min = 0;
    saturationSlider.max = 100;
    saturationSlider.step = 0.1;
    saturationSlider.value = 1;
    saturationSlider.oninput = function()
    {
        inputSound();

        // update the saturationInput
        ge('saturationInput').value = saturationSlider.value;

        setFilters(whichId);
    };
    thePanel.append(saturationSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let grayScaleLabel = ce('div');
    grayScaleLabel.textContent = 'Gray Scale';
    thePanel.append(grayScaleLabel);

    //-//

    let grayScaleInput = ce('input');
    grayScaleInput.id = 'grayScaleInput';
    grayScaleInput.type = 'number';
    grayScaleInput.min = 0;
    grayScaleInput.max = 100;
    grayScaleInput.step = 0.1;
    grayScaleInput.value = 0;
    grayScaleInput.oninput = function()
    {
        inputSound();

        // update the grayScaleSlider
        ge('grayScaleSlider').value = grayScaleInput.value;

        setFilters(whichId);
    };
    thePanel.append(grayScaleInput);

    //-//

    let grayScaleSlider = ce('input');
    grayScaleSlider.id = 'grayScaleSlider';
    grayScaleSlider.type = 'range';
    grayScaleSlider.min = 0;
    grayScaleSlider.max = 100;
    grayScaleSlider.step = 0.1;
    grayScaleSlider.value = 0;
    grayScaleSlider.oninput = function()
    {
        inputSound();

        // update the grayScaleInput
        ge('grayScaleInput').value = grayScaleSlider.value;

        setFilters(whichId);
    };
    thePanel.append(grayScaleSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let blurLabel = ce('div');
    blurLabel.textContent = 'Blur';
    thePanel.append(blurLabel);

    //-//

    let blurInput = ce('input');
    blurInput.id = 'blurInput';
    blurInput.type = 'number';
    blurInput.min = 0;
    blurInput.max = 100;
    blurInput.step = 0.1;
    blurInput.value = 0;
    blurInput.oninput = function()
    {
        inputSound();

        // update blurSlider
        ge('blurSlider').value = blurInput.value;

        setFilters(whichId);
    };
    thePanel.append(blurInput);

    //-//

    let blurSlider = ce('input');
    blurSlider.id = 'blurSlider';
    blurSlider.type = 'range';
    blurSlider.min = 0;
    blurSlider.max = 100;
    blurSlider.step = 0.1;
    blurSlider.value = 0;
    blurSlider.oninput = function()
    {
        inputSound();

        // update blurInput
        ge('blurInput').value = blurSlider.value;

        setFilters(whichId);
    };
    thePanel.append(blurSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let invertLabel = ce('div');
    invertLabel.textContent = 'Invert';
    thePanel.append(invertLabel);

    //-//

    let invertInput = ce('input');
    invertInput.id = 'invertInput';
    invertInput.type = 'number';
    invertInput.min = 0;
    invertInput.max = 100;
    invertInput.step = 0.1;
    invertInput.value = 0;
    invertInput.oninput = function()
    {
        inputSound();

        // update invertSlider
        ge('invertSlider').value = invertInput.value;

        setFilters(whichId);
    };
    thePanel.append(invertInput);

    //-//

    let invertSlider = ce('input');
    invertSlider.id = 'invertSlider';
    invertSlider.type = 'range';
    invertSlider.min = 0;
    invertSlider.max = 100;
    invertSlider.step = 0.1;
    invertSlider.value = 0;
    invertSlider.oninput = function()
    {
        inputSound();

        // update invertInput
        ge('invertInput').value = invertSlider.value;

        setFilters(whichId);
    };
    thePanel.append(invertSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let sepiaLabel = ce('div');
    sepiaLabel.textContent = 'Sepia';
    thePanel.append(sepiaLabel);

    //-//

    let sepiaInput = ce('input');
    sepiaInput.id = 'sepiaInput';
    sepiaInput.type = 'number';
    sepiaInput.id = 'sepiaInput';
    sepiaInput.min = 0;
    sepiaInput.max = 100;
    sepiaInput.step = 0.1;
    sepiaInput.value = 0;
    sepiaInput.oninput = function()
    {
        inputSound();

        // update the sepiaSlider
        ge('sepiaSlider').value = sepiaInput.value;

        setFilters(whichId);
    };
    thePanel.append(sepiaInput);

    //-//

    let sepiaSlider = ce('input');
    sepiaSlider.id = 'sepiaSlider';
    sepiaSlider.type = 'range';
    sepiaSlider.min = 0;
    sepiaSlider.max = 100;
    sepiaSlider.step = 0.1;
    sepiaSlider.value = 0;
    sepiaSlider.oninput = function()
    {
        inputSound();

        // update the sepiaInput
        ge('sepiaInput').value = sepiaSlider.value;

        setFilters(whichId);
    };
    thePanel.append(sepiaSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let dropShadowXLabel = ce('div');
    dropShadowXLabel.textContent = 'Drop Shadow X';
    thePanel.append(dropShadowXLabel);

    //-//

    let dropShadowXInput = ce('input');
    dropShadowXInput.id = 'dropShadowXInput';
    dropShadowXInput.type = 'number';
    dropShadowXInput.min = 0;
    dropShadowXInput.max = 100;
    dropShadowXInput.step = 0.1;
    dropShadowXInput.value = 0;
    dropShadowXInput.oninput = function()
    {
        inputSound();

        // update the dropShadowXSlider
        ge('dropShadowXSlider').value = dropShadowXInput.value;

        setFilters(whichId);
    };
    thePanel.append(dropShadowXInput);

    //-//

    let dropShadowXSlider = ce('input');
    dropShadowXSlider.id = 'dropShadowXSlider';
    dropShadowXSlider.type = 'range';
    dropShadowXSlider.min = 0;
    dropShadowXSlider.max = 100;
    dropShadowXSlider.step = 0.1;
    dropShadowXSlider.value = 0;
    dropShadowXSlider.oninput = function()
    {
        inputSound();

        // update the dropShadowXInput
        ge('dropShadowXInput').value = dropShadowXSlider.value;

        setFilters(whichId);
    };
    thePanel.append(dropShadowXSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let dropShadowYLabel = ce('div');
    dropShadowYLabel.textContent = 'Drop Shadow Y';
    thePanel.append(dropShadowYLabel);

    //-//

    let dropShadowYInput = ce('input');
    dropShadowYInput.id = 'dropShadowYInput';
    dropShadowYInput.type = 'number';
    dropShadowYInput.min = 0;
    dropShadowYInput.max = 100;
    dropShadowYInput.step = 0.1;
    dropShadowYInput.value = 0;
    dropShadowYInput.oninput = function()
    {
        inputSound();

        // update the dropShadowYSlider
        ge('dropShadowYSlider').value = dropShadowYInput.value;

        setFilters(whichId);
    };
    thePanel.append(dropShadowYInput);

    //-//

    let dropShadowYSlider = ce('input');
    dropShadowYSlider.id = 'dropShadowYSlider';
    dropShadowYSlider.type = 'range';
    dropShadowYSlider.min = 0;
    dropShadowYSlider.max = 100;
    dropShadowYSlider.step = 0.1;
    dropShadowYSlider.value = 0;
    dropShadowYSlider.oninput = function()
    {
        inputSound();

        // update the dropShadowYInput
        ge('dropShadowYInput').value = dropShadowYSlider.value;

        setFilters(whichId);
    };
    thePanel.append(dropShadowYSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let dropShadowBlurRadiusLabel = ce('div');
    dropShadowBlurRadiusLabel.textContent = 'Blur Radius';
    thePanel.append(dropShadowBlurRadiusLabel);

    //-//

    let dropShadowBlurRadiusInput = ce('input');
    dropShadowBlurRadiusInput.id = 'dropShadowBlurRadiusInput';
    dropShadowBlurRadiusInput.type = 'number';
    dropShadowBlurRadiusInput.min = 0;
    dropShadowBlurRadiusInput.max = 100;
    dropShadowBlurRadiusInput.step = 0.1;
    dropShadowBlurRadiusInput.value = 0;
    dropShadowBlurRadiusInput.oninput = function()
    {
        inputSound();
    
        // update the dropShadowBlurRadiusSlider
        ge('dropShadowBlurRadiusSlider').value = dropShadowBlurRadiusInput.value;

        setFilters(whichId);
    };
    thePanel.append(dropShadowBlurRadiusInput);

    //-//

    let dropShadowBlurRadiusSlider = ce('input');
    dropShadowBlurRadiusSlider.id = 'dropShadowBlurRadiusSlider';
    dropShadowBlurRadiusSlider.type = 'range';
    dropShadowBlurRadiusSlider.min = 0;
    dropShadowBlurRadiusSlider.max = 100;
    dropShadowBlurRadiusSlider.step = 0.1;
    dropShadowBlurRadiusSlider.value = 0;
    dropShadowBlurRadiusSlider.oninput = function()
    {
        inputSound();

        ge('dropShadowBlurRadiusInput').value = dropShadowBlurRadiusSlider.value;

        setFilters(whichId);
    };
    thePanel.append(dropShadowBlurRadiusSlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let dropShadowOpacityLabel = ce('div');
    dropShadowOpacityLabel.textContent = 'Drop Shadow Opacity';
    thePanel.append(dropShadowOpacityLabel);

    //-//

    let dropShadowOpacityInput = ce('input');
    dropShadowOpacityInput.id = 'dropShadowOpacityInput';
    dropShadowOpacityInput.type = 'number';
    dropShadowOpacityInput.min = 0;
    dropShadowOpacityInput.max = 1;
    dropShadowOpacityInput.step = 0.01;
    dropShadowOpacityInput.value = 0.5; // default opacity value
    dropShadowOpacityInput.oninput = function()
    {
        inputSound();

        ge('dropShadowOpacitySlider').value = dropShadowOpacityInput.value;

        setFilters(whichId);
    };
    thePanel.append(dropShadowOpacityInput);

    //-//

    let dropShadowOpacitySlider = ce('input');
    dropShadowOpacitySlider.id = 'dropShadowOpacitySlider';
    dropShadowOpacitySlider.type = 'range';
    dropShadowOpacitySlider.min = 0;
    dropShadowOpacitySlider.max = 1;
    dropShadowOpacitySlider.step = 0.01;
    dropShadowOpacitySlider.value = 0.5; // default opacity value
    dropShadowOpacitySlider.oninput = function()
    {
        inputSound();

        ge('dropShadowOpacityInput').value = dropShadowOpacitySlider.value;

        setFilters(whichId);
    };
    thePanel.append(dropShadowOpacitySlider);

    //-//

    thePanel.append(ce('hr'));

    //-//

    let titleOfApp = ce('a');
    titleOfApp.textContent = 'CATopalian JavaScript Comic Book Creator';
    titleOfApp.href = 'https://github.com/ChristopherAndrewTopalian/CATopalian_JavaScript_Comic_Book_Creator';
    titleOfApp.target = '_blank';
    titleOfApp.style.color = 'rgba(179, 193, 255, 1)';
    titleOfApp.style.textDecoration = 'none';
    thePanel.append(titleOfApp);

    //-//

    let credits = ce('div');
    credits.textContent = 'All Rights Reserved (c) Copyright 2000-2026';
    credits.style.color = 'rgb(130, 130, 130)';
    thePanel.append(credits);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuPlayMovie.js

function menuPlayMovie()
{
    let menuId = 'menuPlayMovieId';

    // if the menu exists, remove it
    if (ge(menuId))
    {
        ge(menuId).remove();
    }

    //-//

    let mainDiv = ce("div");
    mainDiv.id = menuId;
    mainDiv.title = menuId;
    mainDiv.style.position = "absolute";
    mainDiv.style.left = 250 + "px";
    mainDiv.style.top = 25 + "px";
    mainDiv.style.zIndex = 10;
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
    mainDiv.style.float = "left";
    mainDiv.style.overflowY = "auto";
    mainDiv.style.padding = '4px 4px';
    mainDiv.style.borderRadius = 5 + "px";
    ba(mainDiv);

    //-//

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge("menuPlayMovieId").remove();
    } ;
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = "menuPlayMovieId()";
    mainDiv.append(subDiv);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "TV - Video";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //-//

    let playMovieButton = ce("button");
    playMovieButton.textContent = "Play Movie";
    playMovieButton.onclick = function()
    {
        ge("tvMovies").style.visibility = "visible";

        ge("prop_tv_screen_dark").style.visibility = "hidden";

        movieStart('tvMovies');
    };

    playMovieButton.className = "ourButton";
    mainDiv.append(playMovieButton);

    //-//

    let pauseMovieButton = ce("button");
    pauseMovieButton.textContent = "Pause Movie";
    pauseMovieButton.onclick = function()
    {
        movieStop('tvMovies');
    };
    pauseMovieButton.className = "ourButton";
    mainDiv.append(pauseMovieButton);

    //-//

    let theBr = ce("br");
    mainDiv.append(theBr);

    //-//

    let playGifButton = ce("button");
    playGifButton.textContent = "Play Gifs";
    playGifButton.onclick = function()
    {
        textureTimerRepeat(gifsLand, 'prop_tv_screen_dark', 5000);

       //textureTimerRepeat(gifsLand, 'prop_tv_screen_dark', 'src/media/texture/gif/', 5000);
    };
    playGifButton.className = "ourButton";
    mainDiv.append(playGifButton);

    //-//

    let stopGifButton = ce("button");
    stopGifButton.textContent = "Repeat this Gif";
    stopGifButton.onclick = function()
    {
        clearInterval(textureTimerRepeatTimer);
    };
    stopGifButton.className = "ourButton";
    mainDiv.append(stopGifButton);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuQuickPrefs.js

function menuQuickPrefs()
{
    if (ge("quickPrefs"))
    {
        ge("quickPrefs").remove();
    }

    let bottomDiv = ce("div");
    bottomDiv.className = 'interface';
    bottomDiv.style.position = "fixed";
    bottomDiv.style.bottom = 0 + "px";
    bottomDiv.style.right = 0 + "px";
    bottomDiv.id = "quickPrefs";
    bottomDiv.style.zIndex = 10000;
    bottomDiv.oncontextmenu = function()
    {
        ge("quickPrefs").remove();
    };
    ba(bottomDiv);

    //-//

    let camStayButton = ce("button");
    camStayButton.textContent = "CamS";
    camStayButton.style.backgroundColor = "rgb(0, 0, 0)";
    camStayButton.style.color = "rgb(255, 255, 255)";
    camStayButton.onmouseover = function()
    {
        hoverSound();
    };
    camStayButton.onclick = function()
    {
        clickSound();

        cl("camera stay button");
        cameraFlag = "stay";
    };
    camStayButton.setAttribute("gloss","Camera Stay");
    camStayButton.className = "ourButton tags2";
    camStayButton.id = "camStayButton";
    bottomDiv.append(camStayButton);

    //-//

    let camFollowButton = ce("button");
    camFollowButton.textContent = "CamF";
    camFollowButton.style.backgroundColor = "rgb(0, 0, 0)";
    camFollowButton.style.color = "rgb(255, 255, 255)";
    camFollowButton.setAttribute("gloss","Camera Follow");
    camFollowButton.className = "ourButton tags2";
    camFollowButton.onmouseover = function()
    {
        hoverSound();
    };
    camFollowButton.onclick = function()
    {
        clickSound();

        cl("camera follow button");
        cameraFlag = "follow";
    };
    camFollowButton.id = "camStayButton";
    bottomDiv.append(camFollowButton);

    //-//

    let textureBox = ce("button");
    textureBox.textContent = "Tex";
    textureBox.onmouseover = function()
    {
        hoverSound();
    };
    textureBox.onclick = function()
    {
        clickSound();

        makeTextureInfoBox();
    };
    textureBox.setAttribute("gloss","Texture Box");
    textureBox.className = "ourButton tags2";
    bottomDiv.append(textureBox);

    //-//

    let rightClickOffButton = ce('button');
    rightClickOffButton.className = 'ourButton tags2';
    rightClickOffButton.textContent = 'RC Off';
    rightClickOffButton.title = 'Right Click Off';
    rightClickOffButton.setAttribute("gloss","Right Click OFF");
    rightClickOffButton.onmouseover = function()
    {
        hoverSound();
    };
    rightClickOffButton.onclick = function()
    {
        clickSound();

        rightClickOff();
    };
    bottomDiv.append(rightClickOffButton);

    //-//

    let rightClickOnButton = ce('button');
    rightClickOnButton.className = 'ourButton tags2';
    rightClickOnButton.textContent = 'RC On';
    rightClickOnButton.title = 'Right Click On';
    rightClickOnButton.setAttribute("gloss","Right Click ON");
    rightClickOnButton.onmouseover = function()
    {
        hoverSound();
    };
    rightClickOnButton.onclick = function()
    {
        clickSound();
        rightClickOn();
    };
    bottomDiv.append(rightClickOnButton);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuRightClickFlag.js

let theEvent;

// NON DETAILS VERSION OF MENU
function menuRightClickFlag(whichId)
{
    whichId = "menuRightClickFlag";

    // if the menu exists, remove it
    if (ge(whichId))
    {
        ge(whichId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "absolute";
    mainDiv.style.left = 300 + "px";
    mainDiv.style.top = 100 + "px";
    mainDiv.style.backgroundColor = "rgba(0,0,0,0.4)";
    mainDiv.className = "scrolling";
    mainDiv.id = whichId;
    mainDiv.style.zIndex = 10;
    mainDiv.style.float = "left";
    mainDiv.style.overflowY = "auto";
    mainDiv.style.padding = 10 + "px";
    mainDiv.style.borderRadius = 5 + "px";
    mainDiv.style.height = 100 + "px";
    ba(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge(whichId).remove();
    } ;
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = whichId + "()";
    mainDiv.append(subDiv);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "Right Click Menu On/Off";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //-//

    let buttonRightClickOff = ce("button");
    buttonRightClickOff.textContent = "Off";
    buttonRightClickOff.onclick = function()
    {
        rightClickOff();
    };
    buttonRightClickOff.className = "ourButton";
    mainDiv.append(buttonRightClickOff);

    //-//

    let buttonRightClickOn = ce("button");
    buttonRightClickOn.textContent = "On";
    buttonRightClickOn.onclick = function()
    {
        rightClickOn();
    };
    buttonRightClickOn.className = "ourButton";
    mainDiv.append(buttonRightClickOn);

    //-//

    let theText = ce("div");
    theText.textContent = "Allows Right Click Menu or Not";
    theText.style.display = "block";
    //inline //block //none //inline-block
    mainDiv.append(theText);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuScenes.js

// makes a scene menu appear
function menuScenes(whichArray, whichId, menuName, whichSound, theX, theY)
{
    let theMenuId = "menuGifId";

    // if the menu exists, remove it
    if (ge(theMenuId))
    {
        ge(theMenuId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "absolute";
    mainDiv.style.left = 300 + "px";
    mainDiv.style.top = 100 + "px";
    mainDiv.style.width = '200px';
    mainDiv.id = "menuBackgroundId";
    mainDiv.style.zIndex = 1000;
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
    mainDiv.style.float = "left";
    mainDiv.style.overflowY = "auto";
    mainDiv.style.padding = '4px';
    mainDiv.style.borderRadius = 5 + "px";
    mainDiv.style.overflowY = "scroll";
    mainDiv.id = theMenuId;
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge(theMenuId).remove();
    };
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = theMenuId + "()";
    mainDiv.append(subDiv);

    //-//

    for (let x = 0; x < whichArray.length; x++)
    {
        let theButton = ce("button");

        theButton.textContent = whichArray[x].name;

        theButton.onclick = function()
        {
            playSound(whichSound, 1.0);

            scene(whichArray[x].obj);

            sceneEvents(whichArray, x);

            // used for menuSelectorGallery
            currentScene = whichArray[x].obj;
        };

        theButton.className = "ourButton";
        subDiv.append(theButton);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuScenesVertical.js

let currentScene;

function menuScenesVertical()
{
    let menuId = 'menuScenes';

    if (ge(menuId))
    {
        ge(menuId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.id = menuId;
    mainDiv.className = 'interface';
    mainDiv.style.position = "fixed";
    mainDiv.style.right = 0 + "px";
    mainDiv.style.top = 22 + "px";
    mainDiv.style.zIndex = 1000;
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
    ba(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "_";
    theCloseX.className = "ourButton";
    theCloseX.style.position = "absolute";
    theCloseX.style.left = 0 + "px";
    theCloseX.style.top = -22 + "px";
    theCloseX.onclick = function()
    {
        clickSound();
        ge('scenesSubDiv').style.height = 0 + "px";
    };
    mainDiv.append(theCloseX);

    //-//

    let theMaximize = ce("button");
    theMaximize.textContent = "O";
    theMaximize.className = "ourButton";
    theMaximize.style.position = "absolute";
    theMaximize.style.left = 20 + "px";
    theMaximize.style.top = -22 + "px";
    theMaximize.onclick = function()
    {
        clickSound();
        ge("scenesSubDiv").style.height = 200 + "px";
    };
    mainDiv.append(theMaximize);

    //-//

    let subDiv = ce("div");
    subDiv.style.resize = "both";
    subDiv.style.height = 200 + "px";
    subDiv.id = 'scenesSubDiv';
    subDiv.style.marginLeft = "5px";
    subDiv.style.marginRight = "5px";
    subDiv.className = "scrolling";
    subDiv.style.display = 'flex';
    subDiv.style.flexDirection = 'column';
    subDiv.style.gap = 1 + 'px';
    subDiv.style.alignItems = 'flex-start';
    mainDiv.append(subDiv);

    //-//

    let led_circuit_001_btn = ce("button");
    led_circuit_001_btn.textContent = "Led Circuit 001";
    led_circuit_001_btn.className = "ourButton";
    led_circuit_001_btn.onmouseover = function()
    {
        hoverSound();
    };
    led_circuit_001_btn.onclick = function()
    {
        clickSound();

        scene(scene_led_circuit_001);
        sceneEvents(scene_led_circuit_001, 0);

        currentScene = 'scene_led_circuit_001';

        setTimeout(function()
        {
            //scene_led_circuit_001_actions();
        }, 200);
    };
    subDiv.append(led_circuit_001_btn);

    //-//

    let beachButton = ce("button");
    beachButton.textContent = "Beach";
    beachButton.className = "ourButton";
    beachButton.onmouseover = function()
    {
        hoverSound();
    };
    beachButton.onclick = function()
    {
        clickSound();

        scene(scene_beach_001);
        sceneEvents(scene_beach_001, 0);

        currentScene = 'scene_beach_001';
    
        //sceneEvents(scene_beach_001, 'scene_beach_001');

        setTimeout(function()
        {
            scene_beach_001_actions();
        }, 200);
    };
    subDiv.append(beachButton);

    //-//

    let desertButton = ce("button");
    desertButton.textContent = "Desert";
    desertButton.className = "ourButton";
    desertButton.onmouseover = function()
    {
        hoverSound();
    };
    desertButton.onclick = function()
    {
        clickSound();

        scene(scene_desert_001);
        sceneEvents(scene_desert_001, 0);

        currentScene = 'scene_desert_001';

        setTimeout(function()
        {
            scene_desert_001_actions();
        }, 200);
    };
    subDiv.append(desertButton);

    //-//

    let kitchenButton = ce("button");
    kitchenButton.textContent = "Kitchen";
    kitchenButton.className = "ourButton";
    kitchenButton.onmouseover = function()
    {
        hoverSound();
    };
    kitchenButton.onclick = function()
    {
        clickSound();

        scene(scene_kitchen_001);

        currentScene = 'scene_kitchen_001';

        setTimeout(function()
        {
            scene_kitchen_001_actions();
        }, 200);
    };
    subDiv.append(kitchenButton);

    //-//

    let tvRoomButton = ce("button");
    tvRoomButton.textContent = "TV Room";
    tvRoomButton.className = "ourButton";
    tvRoomButton.onmouseover = function()
    {
        hoverSound();
    };
    tvRoomButton.onclick = function()
    {
        clickSound();

        scene(scene_tv_room_001);

        currentScene = 'scene_tv_room_001';

        setTimeout(function()
        {
            scene_tv_room_001_actions();
        }, 200);
    };
    subDiv.append(tvRoomButton);

    //-//

    let gymButton = ce("button");
    gymButton.textContent = "Gym";
    gymButton.className = "ourButton";
    gymButton.onmouseover = function()
    {
        hoverSound();
    };
    gymButton.onclick = function()
    {
        clickSound();

        scene(scene_gym_001);

        currentScene = 'scene_gym_001';

        setTimeout(function()
        {
            scene_gym_001_actions();
        }, 200);
    };
    subDiv.append(gymButton);

    //-//

    let apartmentButton = ce("button");
    apartmentButton.textContent = "Apartment";
    apartmentButton.className = "ourButton";
    apartmentButton.onmouseover = function()
    {
        hoverSound();
    };
    apartmentButton.onclick = function()
    {
        clickSound();

        scene(scene_apartment_001);

        currentScene = 'scene_apartment_001';

        setTimeout(function()
        {
            scene_apartment_001_actions();
        }, 500);
    };
    subDiv.append(apartmentButton);

    //-//

    let theaterButton = ce("button");
    theaterButton.textContent = "Theater";
    theaterButton.className = "ourButton";
    theaterButton.onmouseover = function()
    {
        hoverSound();
    };
    theaterButton.onclick = function()
    {
        clickSound();

        scene(scene_theater);

        currentScene = 'scene_theater';

        setTimeout(function()
        {
            setTimeout(function()
            {
                scene_theater_actions();
            }, 200);
        }, 500);
    };
    subDiv.append(theaterButton);

    //-//

    let woodsButton = ce("button");
    woodsButton.textContent = "Woods";
    woodsButton.className = "ourButton";
    woodsButton.onmouseover = function()
    {
        hoverSound();
    };
    woodsButton.onclick = function()
    {
        clickSound();

        scene(scene_woods_002);

        currentScene = 'scene_woods_002';

        setTimeout(function()
        {
            scene_woods_002_actions();
        }, 200);
    };
    subDiv.append(woodsButton);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuSettings.js

function menuSettings()
{
    // if the menu exists, remove it
    if (ge("menuSettingsId"))
    {
        ge("menuSettingsId").remove();
    }

    // make a main div
    let mainDiv = ce("div");
    mainDiv.style.position = "fixed";
    mainDiv.style.right = 5 + "px";
    mainDiv.style.top = 0 + "px";
    mainDiv.id = "menuSettingsId";
    mainDiv.style.zIndex = 10;
    ba(mainDiv);

    //-//

    let theDetails = ce("details");
    theDetails.style.float = "left";
    theDetails.style.overflowY = "auto";
    theDetails.style.height = 100 + "px";
    theDetails.style.color = "rgb(70, 70, 70)";
    theDetails.title = "menuSettings()";
    mainDiv.append(theDetails);

    //-//

    let theSelect = ce("summary");
    theSelect.textContent = "Camera";
    theDetails.append(theSelect);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "Type";
    titleDiv.style.color = "rgb(255, 255, 255)";
    theDetails.append(titleDiv);

    //-//

    let buttonFollow = ce("button");
    buttonFollow.textContent = "Follow";
    buttonFollow.onclick = function()
    {
        cameraFlag = "follow";
    };
    buttonFollow.className = "ourButton";
    titleDiv.append(buttonFollow);

    //-//

    let buttonStay = ce("button");
    buttonStay.textContent = "Stay";
    buttonStay.onclick = function()
    {
        cameraFlag = "stay";
    };
    buttonStay.className = "ourButton";
    titleDiv.append(buttonStay);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuTvLoop.js

function menuTvLoop(whichArray, whichId, menuName, whichSound, theX, theY)
{
    let theMenuId = "menuGifId";

    // if the menu exists, remove it
    if (ge(theMenuId))
    {
        ge(theMenuId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "absolute";
    mainDiv.style.left = 250 + "px";
    mainDiv.style.top = 25 + "px";
    mainDiv.id = "menuBackgroundId";
    mainDiv.style.zIndex = 10;
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
    mainDiv.style.overflowY = "auto";
    mainDiv.style.padding = '4px';
    mainDiv.style.borderRadius = 5 + "px";
    mainDiv.id = theMenuId;
    ba(mainDiv);

    //-//

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge(theMenuId).remove();
    };
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = theMenuId + "()";
    mainDiv.append(subDiv);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "TV OPTION GIFS";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //-//

    let loopButton = ce("button");
    loopButton.textContent = "Tv Loop";
    loopButton.className = "ourButton";
    loopButton.onclick = function()
    {
        textureTimerRepeat(gifsLand, 'prop_tv_screen_dark', 5000);
    };
    mainDiv.append(loopButton);

    //-//

    let clearButton = ce("button");
    clearButton.textContent = "Stop Gifs";
    clearButton.className = "ourButton";
    clearButton.onclick = function()
    {
        clearInterval(textureTimerRepeatTimer);
    };
    mainDiv.append(clearButton);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuVoiceLoop.js

function menuVoiceLoop()
{
    // if the menu exists
    if (ge("menuVoiceLoopId"))
    {
        // remove the menu
        ge("menuVoiceLoopId").remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "absolute";
    mainDiv.style.left = 300 + "px";
    mainDiv.style.top = 100 + "px";
    mainDiv.style.backgroundColor = "rgba(0,0,0,0.4)";
    mainDiv.style.overflowY = "scroll";
    mainDiv.id = "menuVoiceLoopId";
    mainDiv.style.zIndex = 10;
    mainDiv.style.float = "left";
    mainDiv.style.overflowY = "auto";
    mainDiv.style.padding = '4px';
    mainDiv.style.borderRadius = 5 + "px";
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge("menuVoiceLoopId").remove();
    };
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = "test";
    mainDiv.append(subDiv);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "Voice Loop";
    titleDiv.style.color = "rgb(255, 255, 255)";
    mainDiv.append(titleDiv);

    //-//

    let activateVoicesButton = ce("button");
    activateVoicesButton.textContent = "Activate";
    activateVoicesButton.onclick = function()
    {
        // using sfx array for testing
        soundPlayVoices(sfx, 5000);
    };
    activateVoicesButton.className = "ourButton";
    mainDiv.append(activateVoicesButton);

    //-//

    let deactivateVoicesButton = ce("button");
    deactivateVoicesButton.textContent = "Deactivate";
    deactivateVoicesButton.onclick = function()
    {
        clearInterval(soundPlayVoicesTimer);
    };
    deactivateVoicesButton.className = "ourButton";
    mainDiv.append(deactivateVoicesButton);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuZoom.js

let zoomLevel = 1.0;

function menuZoom()
{
    let theMenuId = "menuZoomId";

    // if the menu exists, remove it
    if (ge(theMenuId))
    {
        ge(theMenuId).remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "fixed";
    mainDiv.style.right = 0 + "px";
    mainDiv.style.top = 30 + "px";
    mainDiv.style.width = 100 + "px";
    mainDiv.id = "menuBackgroundId";
    mainDiv.style.zIndex = 10;
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
    mainDiv.style.float = "left";
    mainDiv.style.overflowY = "auto";
    mainDiv.style.height = 100 + "px";
    mainDiv.style.padding = 10 + "px";
    mainDiv.style.borderRadius = 5 + "px";
    mainDiv.className = "scrolling";
    mainDiv.id = theMenuId;
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge(theMenuId).remove();
    };
    mainDiv.append(theCloseX);

    //-//

    let subDiv = ce("div");
    subDiv.style.color = "rgb(70, 70, 70)";
    subDiv.title = theMenuId + "()";
    mainDiv.append(subDiv);

    //-//

    let titleDiv = ce("div");
    titleDiv.textContent = "Zoom";
    titleDiv.style.color = "rgb(255, 255, 255)";
    subDiv.append(titleDiv);

    //-//

    let theButtonZoomIn = ce("button");
    theButtonZoomIn.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);
        // zoom in - each click zooms in
        zoom(zoomLevel);
        zoomLevel += 0.10;
    }
    theButtonZoomIn.textContent = "+";
    theButtonZoomIn.className = "ourButton";
    subDiv.append(theButtonZoomIn);

    //-//

    let theButtonZoomOut = ce("button");
    theButtonZoomOut.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);
        // zoom in - each click zooms in
        zoom(zoomLevel);
        zoomLevel -= 0.10;
    }

    theButtonZoomOut.textContent = "-";
    theButtonZoomOut.className = "ourButton";
    subDiv.append(theButtonZoomOut);

    //-//

    let theButton = ce("button");
    theButton.onclick = function()
    {
        // playSound("sfx_warp_001", 1.0);
        zoom(1.35);
    }

    theButton.textContent = "1.0";
    theButton.className = "ourButton";
    subDiv.append(theButton);

    //-//

    let theButton1 = ce("button");
    theButton1.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);
        zoom(1.5);
    };
    theButton1.textContent = "1.5";
    theButton1.className = "ourButton";
    subDiv.append(theButton1);

    //-//

    let theButton2 = ce("button");
    theButton2.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);
        zoom(2.0);
    };
    theButton2.textContent = "2.0";
    theButton2.className = "ourButton";
    subDiv.append(theButton2);

    //-//

    let theButton3 = ce("button");
    theButton3.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);
        zoom(2.5);
    };
    theButton3.textContent = "2.5";
    theButton3.className = "ourButton";
    subDiv.append(theButton3);

    //-//

    let theButton4 = ce("button");
    theButton4.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);
        zoom(3.0);
    };
    theButton4.textContent = "3.0";
    theButton4.className = "ourButton";
    subDiv.append(theButton4);

    //-//

    let theButton5 = ce("button");
    theButton5.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);
        zoom(3.5);
    };
    theButton5.textContent = "3.5";
    theButton5.className = "ourButton";
    subDiv.append(theButton5);

    //-//

    let theButton6 = ce("button");
    theButton6.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);
        zoom(4.0);
    }
    theButton6.textContent = "4.0";
    theButton6.className = "ourButton";
    subDiv.append(theButton6);

    //-//

    let theButton7 = ce("button");
    theButton7.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);
        zoom(4.5);
    }
    theButton7.textContent = "4.5";
    theButton7.className = "ourButton";
    subDiv.append(theButton7);

    //-//

    let theButton8 = ce("button");
    theButton8.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);
        zoom(5.0);
    };
    theButton8.textContent = "5.0";
    theButton8.className = "ourButton";
    subDiv.append(theButton8);

    //-//

    let theButton9 = ce("button");
    theButton9.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);
        zoom(5.5);
    };
    theButton9.textContent = "5.5";
    theButton9.className = "ourButton";
    subDiv.append(theButton9);

    //-//

    let theButton10 = ce("button");
    theButton10.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);
        zoom(6.0);
    };
    theButton10.textContent = "6.0";
    theButton10.className = "ourButton";
    subDiv.append(theButton10);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menu_slider.js

function menuSlider(whichId, whichSlider, whichOutput, whichFilter)
{
    let theValue = ge(whichSlider).value;

    ge(whichId).style.filter += ""+whichFilter+"("+theValue+")";

    ge(whichOutput).value = theValue;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// setMenuOptionsValues.js

/*
menuOptions.js & setMenuOptionsValues.js: Both mainDiv and thePanel receive id = 'menuOptionsId'; posXInput.oninput passes + 'px' into a <input type="range"> slider (which rejects 'px'); and setMenuOptionsValues.js looks for rotateSlider, hueSetInput, and saturateInput, whereas menuOptions.js creates rotationSlider, hueInput, and saturationInput.
*/

function setMenuOptionsValues(whichArray, x)
{
    // zIndex
    if (ge('zIndexInput'))
    {
        ge('zIndexInput').value = whichArray[x].theLayer;
    }

    // size
    if (ge('sizeInput'))
    {
        ge("sizeInput").value = whichArray[x].sizeX;
    }

    // sizeSlider
    if (ge('sizeSlider'))
    {
        ge("sizeSlider").value = whichArray[x].sizeX;
    }

    //-//

    // rotationInput
    if (ge('rotationInput'))
    {
        ge("rotationInput").value = whichArray[x].rotationAmount.replace("deg", "");
    }

    // rotateSlider
    if (ge('rotateSlider'))
    {
        ge("rotateSlider").value = whichArray[x].rotationAmount.replace("deg", "");
    }

    //-//

    if (ge('posXInput'))
    {
        ge("posXInput").value = whichArray[x].posX;
    }

    if (ge('posXSlider'))
    {
        ge("posXSlider").value = whichArray[x].posX;
    }

    //-//

    if (ge('posYInput'))
    {
        ge("posYInput").value = whichArray[x].posY;
    }

    if (ge('posYSlider'))
    {
        ge("posYSlider").value = whichArray[x].posY;
    }

    if (ge('opacityInput'))
    {
        ge('opacityInput').value = whichArray[x].theOpacity;
    }

    if (ge('opacitySlider'))
    {
        ge('opacitySlider').value = whichArray[x].theOpacity;
    }

    //-//

    // contrast textarea value
    if (ge('contrastInput'))
    {
        ge("contrastInput").value = whichArray[x].theContrast;
    }

    // contrast slider value
    if (ge('contrastSlider'))
    {
        ge("contrastSlider").value = whichArray[x].theContrast;
    }

    //-//

    // brightness textarea value
    if (ge('brightnessInput'))
    {
        ge("brightnessInput").value = whichArray[x].theBrightness;
    }

    // brightness slider value
    if (ge('brightnessSlider'))
    {
        ge("brightnessSlider").value = whichArray[x].theBrightness;
    }

    //-//

    // hue textarea value
    if (ge('hueSetInput'))
    {
        ge("hueSetInput").value = whichArray[x].theHue;
    }

    // hue slider value
    if (ge('hueSetSlider'))
    {
        ge("hueSetSlider").value = whichArray[x].theHue;
    }

    //-//

    // saturate textarea value
    if (ge('saturateInput'))
    {
        ge("saturateInput").value = whichArray[x].theSaturation;
    }

    // saturate slider value
    if (ge('saturateSlider'))
    {
        ge("saturateSlider").value = whichArray[x].theSaturation;
    }

    //-//

    // grayscale textarea value
    if (ge('grayScaleInput'))
    {
        ge("grayScaleInput").value = whichArray[x].theGrayscale;
    }

    // grayscale slider value
    if (ge('grayScaleSlider'))
    {
        ge("grayScaleSlider").value = whichArray[x].theGrayscale;
    }

    //-//

    // invert textarea value
    if (ge('invertInput'))
    {
        ge("invertInput").value = whichArray[x].theInvert;
    }

    // invert slider value
    if (ge('invertSlider'))
    {
        ge("invertSlider").value = whichArray[x].theInvert;
    }

    //-//

    // blur textarea value
    if (ge('blurInput'))
    {
        ge("blurInput").value = whichArray[x].theBlur;
    }

    // blur slider value
    if (ge('blurSlider'))
    {
        ge("blurSlider").value = whichArray[x].theBlur;
    }

    //-//

    // sepia textarea value
    if (ge('sepiaInput'))
    {
        ge("sepiaInput").value = whichArray[x].theSepia;
    }

    // sepia slider value
    if (ge('sepiaSlider'))
    {
        ge("sepiaSlider").value = whichArray[x].theSepia;
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// setMenuOptionsValuesOnRightClick.js

function setMenuOptionsValuesOnRightClick(whichId)
{
    ge("zIndexInput").value = window.getComputedStyle(ge(whichId)).getPropertyValue('z-index');

    // sizeInput
    ge("sizeInput").value = ge(whichId).getBoundingClientRect().width;

    // sizeSlider
    ge("sizeSlider").value = ge(whichId).getBoundingClientRect().width;

    //-//

    // rotationInput
    ge("rotationInput").value = 0;

    // rotationSlider
    ge("rotationSlider").value = 0;

    //-//

    //ge("posXInput").value = ge(whichId).style.left;
    ge("posXInput").value = ge(whichId).getBoundingClientRect().left;

    ge("posXSlider").value = ge(whichId).getBoundingClientRect().left;

    //-//

    ge("posYInput").value = ge(whichId).getBoundingClientRect().top;

    ge("posYSlider").value = ge(whichId).getBoundingClientRect().top;

    //-//

    ge("opacityInput").value = window.getComputedStyle(ge(whichId)).getPropertyValue('opacity');

    ge("opacitySlider").value = window.getComputedStyle(ge(whichId)).getPropertyValue('opacity');

    // contrast textarea value
    //ge("contrastInput").value = window.getComputedStyle(ge(whichId)).getPropertyValue('contrast');

    //ge("contrastSlider").value = window.getComputedStyle(ge(whichId)).getPropertyValue('contrast');

    //ge("contrastInput").value = whichArray[x].theContrast;

    // contrast slider value
    //ge("contrastSlider").value = whichArray[x].theContrast;

    //-//

    // brightness textarea value
    //ge("brightnessTextarea").value = whichArray[x].theBrightness;

    // brightness slider value
    //ge("brightnessSlider").value = whichArray[x].theBrightness;

    //-//

    // hue textarea value
    //ge("hueSetTextarea").value = whichArray[x].theHue;

    // hue slider value
    //ge("hueSetSlider").value = whichArray[x].theHue;

    //-//

    // saturate textarea value
    //ge("saturateTextarea").value = whichArray[x].theSaturation;

    // saturate slider value
    //ge("saturateSlider").value = whichArray[x].theSaturation;

    //-//

    // grayscale textarea value
    //ge("grayScaleTextarea").value = whichArray[x].theGrayscale;

    // grayscale slider value
    //ge("grayScaleSlider").value = whichArray[x].theGrayscale;

    //-//

    // invert textarea value
    //ge("invertTextarea").value = whichArray[x].theInvert;

    // invert slider value
    //ge("invertSlider").value = whichArray[x].theInvert;

    //-//

    // blur textarea value
    //ge("blurTextarea").value = whichArray[x].theBlur;

    // blur slider value
    //ge("blurSlider").value = whichArray[x].theBlur;

    //-//

    // sepia textarea value
    //ge("sepiaTextarea").value = whichArray[x].theSepia;

    // sepia slider value
    //ge("sepiaSlider").value = whichArray[x].theSepia;

    //-//

    // set the opacity value of the text area to the current value width of the object
    //ge("opacityTextarea").value = whichArray[x].theOpacity;

    //set the value of the positionX slider to the current position of the object
    //ge("opacitySlider").value = whichArray[x].theOpacity;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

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

// galleryMakerArray.js

let galleryCharactersArray = [
    'src/media/texture/model/maven/full/front.webp',
    'src/media/texture/model/maven/full/back.webp',
    'src/media/texture/model/maven/full/left.webp',
    'src/media/texture/model/maven/full/diagonal_right.webp'
];

// or is we are using the aoo function
let galleryCharactersAOO = [
    {
        name: 'Maven',
        id: 'maven_front',
        texture: 'src/media/texture/model/maven/full/front.webp',
        sizeX: 100,
        category: 'maven'
    },

    {
        id: 'maven_back',
        texture: 'src/media/texture/model/maven/full/back.webp',
        sizeX: 100,
        category: 'maven'
    },

    {
        id: 'maven_left',
        texture: 'src/media/texture/model/maven/full/left.webp',
        sizeX: 100,
        category: 'maven'
    },

    {
        id: 'maven_left',
        texture: 'src/media/texture/model/maven/full/diagonal_right.webp',
        sizeX: 100,
        category: 'maven'
    },
];

function galleryMakerArray(whichArray, whichCategory)
{
    if (ge("characterGalleryId"))
    {
        ge("characterGalleryId").remove();
    }
    else
    {
        // sortByNameAndCategory(galleryCharactersArray, "up");
        galleryCharactersArray.sort();

        let mainDiv = ce("div");
        mainDiv.id = "characterGalleryId";
        mainDiv.style.position = "fixed";
        mainDiv.style.left = 30 + "px";
        mainDiv.style.top = 30 + "px";
        mainDiv.style.width = 800 + "px";
        mainDiv.style.height = 350 + "px";
        mainDiv.style.zIndex = "10000";
        ba(mainDiv);

        //-//

        let subDiv = ce('div');
        subDiv.style.display = 'grid';
        subDiv.style.gridTemplateColumns = 'auto auto auto';
        subDiv.style.width = 800 + "px";
        subDiv.style.height = 350 + "px";
        subDiv.style.overflowY = "scroll";
        subDiv.style.backgroundColor = 'rgba(30, 30, 30, 0.9)';
        mainDiv.append(subDiv);

        //-//

        // close button
        //mainDiv.append(closeButton('characterGalleryId'));

        //-//

        let theCloseX = ce("button");
        theCloseX.textContent = "X";
        theCloseX.className = "ourButton";
        theCloseX.style.position = 'absolute';
        theCloseX.style.left = 0 + 'px';
        theCloseX.style.top = -2 + 'px';
        theCloseX.style.width = 25 + "px";
        theCloseX.style.height = 25 + "px";
        theCloseX.onmouseover = function()
        {
            hoverSound();
        };
        theCloseX.onclick = function()
        {
            ge("characterGalleryId").remove();
        };
        mainDiv.append(theCloseX);

        /*
        let theCloseX = ce("button");
        theCloseX.textContent = "X";
        theCloseX.className = "ourButton";
        theCloseX.style.width = 25 + "px";
        theCloseX.style.height = 25 + "px";
        theCloseX.onclick = function()
        {
            ge("characterGalleryId").remove();
        };
        mainDiv.append(theCloseX);
        */

        //-//

        for (let x = 0; x < whichArray.length; x++)
        {
            let thePerson = ce("img");
            thePerson.className = "gridItemStyle";
            thePerson.src = whichArray[x];
            thePerson.style.width = '50px';
            thePerson.title = whichArray[x];

            thePerson.style.cursor = 'pointer';

            idToMove = whichArray[x].id;

            thePerson.onmouseover = function()
            {
                hoverSound();
            };

            thePerson.onclick = function()
            {
                clickSound();

                let theCreatedPerson = ce("img");
                theCreatedPerson.style.position = "absolute";
                theCreatedPerson.style.left = 400 + "px";
                theCreatedPerson.style.top = 100 + "px";
                theCreatedPerson.style.width = 100 + "px";
                theCreatedPerson.style.zIndex = 5;
                theCreatedPerson.id = whichArray[x] + "_" + x;

                menuOptions(theCreatedPerson.id);

                theCreatedPerson.src = whichArray[x];
                theCreatedPerson.className = 'createdPersonclassName';

                idToMove = theCreatedPerson.id;

                theCreatedPerson.oncontextmenu = function()
                {
                    idToMove = theCreatedPerson.id;

                    menuOptions(theCreatedPerson.id);

                    dragElement(theCreatedPerson.id);

                    menuAnimationsArrayOfObjectsHere(animationsArrayOfObjects, "animation");
                };
                ba(theCreatedPerson);

                makeElementDraggable(theCreatedPerson);
            };
            subDiv.append(thePerson);
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryMakerCountry.js

let countries = [
{
    name: "America",
},

{
    name: "China",
},

{
    name: "Russia"
}
];


function galleryMakerCountry(whichArray, whichCategory, whichCountry)
{
    if (ge("characterGalleryId"))
    {
        ge("characterGalleryId").remove();
    }
    else
    {
        sortByNameAndCategory(everything, "up");

        let mainDiv = ce("div");
        mainDiv.style.position = "fixed";
        mainDiv.style.left = 20 + "px";
        mainDiv.style.top = 30 + "px";
        mainDiv.style.width = 800 + "px";
        mainDiv.style.height = 600 + "px";
        mainDiv.style.overflowY = "scroll";
        mainDiv.className = "gridContainerStyle";
        mainDiv.id = "characterGalleryId";
        mainDiv.style.zIndex = "2000000";
        ba(mainDiv);

        //-//

        // close button
        mainDiv.append(closeButton('characterGalleryId'));

        //-//

        /*
        let theCloseX = ce("button");
        theCloseX.textContent = "X";
        theCloseX.className = "ourButton";
        theCloseX.style.width = 25 + "px";
        theCloseX.style.height = 25 + "px";
        theCloseX.onclick = function()
        {
            ge("characterGalleryId").remove();
        };
        mainDiv.append(theCloseX);
        */

        //-//

        let theDropDownMenu = ce("select");
        theDropDownMenu.className = "gridItemStyle";
        theDropDownMenu.style.height = 40 + "px";
        mainDiv.append(theDropDownMenu);

        //-//

        for (let j = 0; j < countries.length; j++)
        {
            let theOptions = ce("option");
            theOptions.text = countries[j].name;

            theOptions.onclick = function()
            {
                ge("characterGalleryId").remove();

                galleryMaker(galleryJets);

                alert(theOptions.text);
        };
        theDropDownMenu.append(theOptions);
        }

        //-//

        for (let x = 0; x < whichArray.length; x++)
        {
            if (whichArray[x].category == whichCategory && whichArray[x].country == whichCountry)
            {
                let thePerson = ce("img");
                thePerson.className = "gridItemStyle";
                thePerson.src = whichArray[x].texture;
                thePerson.style.width = whichArray[x].sizeX;

                thePerson.title = whichArray[x].name + "\n" + whichArray[x].texture;

                thePerson.style.position = "relative";

                thePerson.style.left = whichArray[x].posX;

                thePerson.style.top = whichArray[x].posY;

                idToMove = whichArray[x].theId;

                //-//

                thePerson.onclick = function()
                {
                    let theCreatedPerson = ce("img");

                    theCreatedPerson.style.position = "absolute";

                    theCreatedPerson.style.left = 400 + "px";
                    theCreatedPerson.style.top = 400 + "px";

                    theCreatedPerson.style.width = whichArray[x].sizeX + "px";

                    theCreatedPerson.style.zIndex = 5;

                    theCreatedPerson.id = whichArray[x].name + "_" + x;

                    menuOptions(theCreatedPerson.id);

                    theCreatedPerson.src = whichArray[x].texture;

                    theCreatedPerson.className = whichArray[x].className;

                    setMenuOptionsValues(whichArray, x);

                    idToMove = theCreatedPerson.id;

                    theCreatedPerson.oncontextmenu = function()
                    {
                        idToMove = theCreatedPerson.id;

                        menuOptions(theCreatedPerson.id);

                        dragElement(theCreatedPerson.id);

                        menuAnimationsArrayOfObjectsHere(animationsArrayOfObjects, "animation");

                        setMenuOptionsValues(whichArray, x);
                    };
                    ba(theCreatedPerson);
                };
                mainDiv.append(thePerson);
            }
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryMakerVideos.js

// combine arrays together into one array
let everythingVideos = [
    {
        name: "Rainy Street with Benches",
        texture: "src/media/video/bg/rain/night/rainy_street_with_benches.mp4",
        theId: "rainy_street_with_benches",
        sizeX: "300",
        posX: "0", 
        posY: "20",
        theOpacity: 1,
        type: "mp4",
        category: "video",
        realName: "rainy_street_with_benches",
        theLayer: 5,
        flipHorizontal: false,
        flipVertical: false,
        className: "characterStyle",
        rotationAmount: 0 + "deg",
        theBrightness: 1.0,
        theContrast: 1.3,
        theHue: 0,
        theSaturation: 1.0,
        theBlur: 0,
        theInvert: 0,
        theGrayscale: 0,
        theSepia: 0,
        theDropShadowX: "10px",
        theDropShadowY: "10px",
        theDropShadowBlurRadius: "10px",
        theDropShadowColor: "black",
        info: "It's a rainy street that has benches"
    },

{
    name: "trees_blowing_in_wind",
    texture: "src/media/video/bg/trees/trees_blowing_in_the_wind.mp4",
    theId: "trees_blowing_in_wind",
    sizeX: "300",
    posX: "0", 
    posY: "20",
    theOpacity: 1,
    type: "mp4",
    category: "video",
    realName: "trees_blowing_in_wind",
    theLayer: 5,
    flipHorizontal: false,
    flipVertical: false,
    className: "characterStyle",
    rotationAmount: 0 + "deg",
    theBrightness: 1.0,
    theContrast: 1.3,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
    info: "Information about the"
},

{
    name: "beach_waves",
    texture: "src/media/video/bg/ocean/beach_waves.mp4",
    theId: "beach_waves",
    sizeX: "300",
    posX: "0", 
    posY: "20",
    theOpacity: 1,
    type: "mp4",
    category: "video",
    realName: "beach_waves",
    theLayer: 5,
    flipHorizontal: false,
    flipVertical: false,
    className: "characterStyle",
    rotationAmount: 0 + "deg",
    theBrightness: 1.0,
    theContrast: 1.3,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
    info: "Beach waves moving"
}

];

function galleryMakerVideos(whichArray, whichCategory)
{
    if (ge("characterGalleryId"))
    {
        ge("characterGalleryId").remove();
    }
    else
    {
        sortByNameAndCategory(everythingVideos, "up");

        let mainDiv = ce("div");
        mainDiv.id = "characterGalleryId";
        mainDiv.style.position = "fixed";
        mainDiv.style.left = 30 + "px";
        mainDiv.style.top = 30 + "px";
        mainDiv.style.width = 800 + "px";
        mainDiv.style.height = 350 + "px";
        //mainDiv.style.overflowY = "scroll";
        mainDiv.style.zIndex = "10000";
        ba(mainDiv);

        //-//

        // close button
        // mainDiv.append(closeButton('characterGalleryId'));

        //-//

        let subDiv = ce('div');
        subDiv.style.display = 'grid';
        subDiv.style.gridTemplateColumns = 'auto auto auto';
        subDiv.style.width = 800 + "px";
        subDiv.style.height = 350 + "px";
        subDiv.style.overflowY = "scroll";
        subDiv.style.backgroundColor = 'rgba(30, 30, 30, 0.9)';
        mainDiv.append(subDiv);

        //-//

        let theCloseX = ce("button");
        theCloseX.textContent = "X";
        theCloseX.className = "ourButton";
        theCloseX.style.position = 'absolute';
        theCloseX.style.left = 0 + 'px';
        theCloseX.style.top = -2 + 'px';
        theCloseX.style.width = 25 + "px";
        theCloseX.style.height = 25 + "px";
        theCloseX.onmouseover = function()
        {
            hoverSound();
        };
        theCloseX.onclick = function()
        {
            ge("characterGalleryId").remove();
        };
        mainDiv.append(theCloseX);

        //-//

        for (let x = 0; x < whichArray.length; x++)
        {
            if (whichArray[x].category == whichCategory)
            {
                let theVideo = ce("video");
                theVideo.className = "gridItemStyle";
                theVideo.src = whichArray[x].texture;
                theVideo.style.width = whichArray[x].sizeX;

                theVideo.title = whichArray[x].name + "\n" + whichArray[x].texture;

                theVideo.style.position = "relative";

                theVideo.style.left = whichArray[x].posX;

                theVideo.style.top = whichArray[x].posY;

                idToMove = whichArray[x].theId;

                //-//

                theVideo.onmouseover = function()
                {
                    theVideo.play();
                    hoverSound();
                }

                theVideo.muted = true;

                theVideo.onmouseout = function()
                {
                    theVideo.pause();
                }

                theVideo.onclick = function()
                {
                    clickSound();

                    let theCreatedVideo = ce("video");

                    theCreatedVideo.style.position = "absolute";

                    theCreatedVideo.style.left = 300 + "px";
                    theCreatedVideo.style.top = 100 + "px";

                    theCreatedVideo.style.width = whichArray[x].sizeX + "px";

                    theCreatedVideo.style.zIndex = 5;

                    theCreatedVideo.loop = true;

                    theCreatedVideo.autoplay = true;

                    theCreatedVideo.id = whichArray[x].name + "_" + x;

                    menuOptions(theCreatedVideo.id);

                    theCreatedVideo.src = whichArray[x].texture;

                    theCreatedVideo.className = whichArray[x].className;

                    setMenuOptionsValues(whichArray, x);

                    idToMove = theCreatedVideo.id;

                    theCreatedVideo.oncontextmenu = function()
                    {
                        idToMove = theCreatedVideo.id;

                        menuOptions(theCreatedVideo.id);

                        dragElement(theCreatedVideo.id);

                        menuAnimationsArrayOfObjectsHere(animationsArrayOfObjects, "animation");

                        setMenuOptionsValues(whichArray, x);
                    };
                    ba(theCreatedVideo);

                    makeElementDraggable(theCreatedVideo);
                };
                subDiv.append(theVideo);
            }
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryArtillery.js

let galleryArtillery = [
    {
        name: 'howitzer_m119_105mm',
        theId: 'howitzer_m119_105mm',
        texture: 'src/media/texture/prop/artillery/howitzer/howitzer_m119_105mm/howitzer_m119_105mm.webp',
        sizeX: 150
        // https://en.wikipedia.org/wiki/M119_howitzer
    },
    {
        name: 'm224_60mm',
        theId: 'm224_60mm',
        texture: 'src/media/texture/prop/artillery/motar/m224_60mm/m224_60mm.webp',
        sizeX: 200
        // https://en.wikipedia.org/wiki/M224_mortar
    },
    {
        name: 'M120_120mm',
        theId: 'M120_120mm',
        texture: 'src/media/texture/prop/artillery/motar/M120_120mm/M120_120mm.webp',
        sizeX: 150
    },
    {
        name: 'artillery_001',
        theId: 'artillery_001',
        texture: 'src/media/texture/prop/artillery/artillery_001.webp',
        sizeX: 150
    },
    {
        name: 'artillery_002',
        theId: 'artillery_002',
        texture: 'src/media/texture/prop/artillery/artillery_002.webp',
        sizeX: 150
    },
    {
        name: 'artillery_003',
        theId: 'artillery_003',
        texture: 'src/media/texture/prop/artillery/artillery_003.webp',
        sizeX: 150
    },
    {
        name: 'artillery_004',
        theId: 'artillery_004',
        texture: 'src/media/texture/prop/artillery/artillery_004.webp',
        sizeX: 150
    },
    {
        name: 'artillery_005',
        theId: 'artillery_005',
        texture: 'src/media/texture/prop/artillery/artillery_005.webp',
        sizeX: 150
    },
    {
        name: 'artillery_006',
        theId: 'artillery_006',
        texture: 'src/media/texture/prop/artillery/artillery_006.webp',
        sizeX: 150
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryBody.js

let galleryBody = [
    {
        name: 'maven_body_front_001',
        theId: 'maven_body_front_001',
        texture: 'src/media/texture/model/maven/body/body_front.webp',
        sizeX: 100,
        className: 'characterStyle'
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryCharacters.js

let galleryCharacters = [
    {
        name: 'Ayan Front',
        theId: 'ayanFront',
        texture: 'src/media/texture/model/ayan/standing/model_ayan_standing_front.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Ayan Back',
        theId: 'ayanBack',
        texture: 'src/media/texture/model/ayan/standing/model_ayan_standing_back.webp',
        sizeX: 200,
        className: 'characterStyle'
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryComponents.js

// galleryComponents.js

let galleryComponents = [
    {
        name: 'LED Green',
        theId: 'led_green',
        texture: 'src/media/texture/prop/electronics/led/led_green.svg',
        sizeX: 200
    },
    {
        name: 'Resistor 100 Ohm',
        theId: 'resistor_100_ohm',
        texture: 'src/media/texture/prop/electronics/resistor/resistor_100_ohm.svg',
        sizeX: 100
    },
    {
        name: 'Two AA Batteries',
        theId: 'two_aa_batteries',
        texture: 'src/media/texture/prop/electronics/batteries/two_aa_batteries.svg',
        sizeX: 100
    },
    {
        name: 'Capacitor Electrolytic',
        theId: 'capacitor_electrolytic',
        texture: 'src/media/texture/prop/electronics/capacitors/electrolytic/capacitor_electrolytic.svg',
        sizeX: 100
    },
    {
        name: 'Transistor - BJT - NPN 3904',
        theId: 'transistor_bjt_npn_3904',
        texture: 'src/media/texture/prop/electronics/transistors/bjt/transistor_bjt_npn_3904.svg',
        sizeX: 100
    },
    {
        name: 'LDR Light Dependent Resistor',
        theId: 'ldr_light_dependent_resistor',
        texture: 'src/media/texture/prop/electronics/ldr/ldr_light_dependent_resistor.svg',
        sizeX: 100
    },
    {
        name: 'Wire - Lead - Positive - Red',
        theId: 'wire_positive_red',
        texture: 'src/media/texture/prop/electronics/wire/lead/wire_positive_red.svg',
        sizeX: 100
    },
    {
        name: 'Wire - Lead - Negative - Green',
        theId: 'wire_negative_green',
        texture: 'src/media/texture/prop/electronics/wire/lead/wire_negative_green.svg',
        sizeX: 100
    },
    {
        name: 'Cardboard Box',
        theId: 'cardboard_box',
        texture: 'src/media/texture/prop/electronics/cardboard_box/cardboard_box.png',
        sizeX: 100
    },
    {
        name: 'Rails - Paperclips - 10',
        theId: 'rails_paperclips_10',
        texture: 'src/media/texture/prop/electronics/rails/rails_paperclips_10.svg',
        sizeX: 100
    },
    {
        name: 'IR Infrared Receiver',
        theId: 'ir_receiver',
        texture: 'src/media/texture/prop/electronics/ir/ir_receiver/ir_receiver.svg',
        sizeX: 100
    },
    {
        name: 'Wire Positive Curved',
        theId: 'wire_positive_red_curved',
        texture: 'src/media/texture/prop/electronics/wire/battery/wire_positive_red_curved.svg',
        sizeX: 100
    },
    {
        name: 'Wire Negative Curved',
        theId: 'wire_negative_green_curved',
        texture: 'src/media/texture/prop/electronics/wire/battery/wire_negative_green_curved.svg',
        sizeX: 100
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryDesks.js

let galleryDesks = [
    {
        name: 'desk_001',
        theId: 'desk_001',
        texture: 'src/media/texture/prop/desk/desk_001.webp',
        sizeX: 200
    },
    {
        name: 'desk_002',
        theId: 'desk_002',
        texture: 'src/media/texture/prop/desk/desk_002.webp',
        sizeX: 200
    },
    {
        name: 'desk_003',
        theId: 'desk_003',
        texture: 'src/media/texture/prop/desk/desk_003.webp',
        sizeX: 200
    },
    {
        name: 'desk_004',
        theId: 'desk_004',
        texture: 'src/media/texture/prop/desk/desk_004.webp',
        sizeX: 200
    },
    {
        name: 'desk_005',
        theId: 'desk_005',
        texture: 'src/media/texture/prop/desk/desk_005.webp',
        sizeX: 200
    },
    {
        name: 'desk_006',
        theId: 'desk_006',
        texture: 'src/media/texture/prop/desk/desk_006.webp',
        sizeX: 200
    },
    {
        name: 'desk_008',
        theId: 'desk_008',
        texture: 'src/media/texture/prop/desk/desk_008.webp',
        sizeX: 200
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryDronesMilitary.js

let galleryDronesMilitary = [
    {
        name: 'mq-1c_warrior',
        theId: 'mq-1c_warrior',
        texture: 'src/media/texture/prop/drones/military/mq-1c_warrior/mq-1c_warrior.webp',
        sizeX: 200
        // https://en.wikipedia.org/wiki/File:MQ-1C_Warrior_(2005-08-11).jpg
    },
    {
        name: 'drone_001',
        theId: 'drone_001',
        texture: 'src/media/texture/prop/drones/military/drone_001.webp',
        sizeX: 200
    },
    {
        name: 'drone_002',
        theId: 'drone_002',
        texture: 'src/media/texture/prop/drones/military/drone_002.webp',
        sizeX: 200
    },
    {
        name: 'drone_003',
        theId: 'drone_003',
        texture: 'src/media/texture/prop/drones/military/drone_003.webp',
        sizeX: 200
    },
    {
        name: 'drone_004',
        theId: 'drone_004',
        texture: 'src/media/texture/prop/drones/military/drone_004.webp',
        sizeX: 200
    },
    {
        name: 'drone_005',
        theId: 'drone_005',
        texture: 'src/media/texture/prop/drones/military/drone_005.webp',
        sizeX: 200
    },
    {
        name: 'drone_006',
        theId: 'drone_006',
        texture: 'src/media/texture/prop/drones/military/drone_006.webp',
        sizeX: 200
    },
    {
        name: 'drone_007',
        theId: 'drone_007',
        texture: 'src/media/texture/prop/drones/military/drone_007.webp',
        sizeX: 200
    },
    {
        name: 'drone_008',
        theId: 'drone_008',
        texture: 'src/media/texture/prop/drones/military/drone_008.webp',
        sizeX: 200
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryHeads.js

let galleryHeads = [
    {
        name: 'Maven',
        theId: 'Maven_Head',
        texture: 'src/media/texture/model/maven/head/head_front.webp',
        sizeX: 150,
        className: 'characterStyle'
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryHumvees.js

// galleryHumvees.js

let galleryHumvees = [
    {
        name: 'humvee_001',
        theId: 'humvee_001',
        texture: 'src/media/texture/prop/humvee/humvee_001.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'humvee_002',
        theId: 'humvee_002',
        texture: 'src/media/texture/prop/humvee/humvee_002.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'humvee_003',
        theId: 'humvee_003',
        texture: 'src/media/texture/prop/humvee/humvee_003.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'humvee_004',
        theId: 'humvee_004',
        texture: 'src/media/texture/prop/humvee/humvee_004.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'humvee_005',
        theId: 'humvee_005',
        texture: 'src/media/texture/prop/humvee/humvee_005.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'humvee_006',
        theId: 'humvee_006',
        texture: 'src/media/texture/prop/humvee/humvee_006.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'humvee_007',
        theId: 'humvee_007',
        texture: 'src/media/texture/prop/humvee/humvee_007.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'humvee_008',
        theId: 'humvee_008',
        texture: 'src/media/texture/prop/humvee/humvee_008.webp',
        sizeX: 200,
        country: 'America'
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryJeeps.js

let galleryJeeps = [
    {
        name: 'jeep_001',
        theId: 'jeep_001',
        texture: 'src/media/texture/prop/jeeps/jeep_001.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'jeep_002',
        theId: 'jeep_002',
        texture: 'src/media/texture/prop/jeeps/jeep_002.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'jeep_003',
        theId: 'jeep_003',
        texture: 'src/media/texture/prop/jeeps/jeep_003.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'jeep_004',
        theId: 'jeep_004',
        texture: 'src/media/texture/prop/jeeps/jeep_004.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'jeep_005',
        theId: 'jeep_005',
        texture: 'src/media/texture/prop/jeeps/jeep_005.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'jeep_006',
        theId: 'jeep_006',
        texture: 'src/media/texture/prop/jeeps/jeep_006.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'jeep_007',
        theId: 'jeep_007',
        texture: 'src/media/texture/prop/jeeps/jeep_007.webp',
        sizeX: 200,
        country: 'America'
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryJets.js

let galleryJets = [
    {
        name: 'f16_fighting_falcon',
        theId: 'f16_fighting_falcon',
        texture: 'src/media/texture/prop/jet/f16_fighting_falcon/f16_fighting_falcon.webp',
        sizeX: 200,
        country: 'America'
        // https://en.wikipedia.org/wiki/General_Dynamics_F-16_Fighting_Falcon
    },
    {
        name: 'f-35a_lightning_II_joint_strike_fighter',
        theId: 'f-35a_lightning_II_joint_strike_fighter',
        texture: 'src/media/texture/prop/jet/f-35a_lightning_II_joint_strike_fighter/f-35a_lightning_II_joint_strike_fighter.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'china_j-20',
        theId: 'china_j-20',
        texture: 'src/media/texture/prop/jet/china_j-20/china_j-20.webp',
        sizeX: 200,
        country: 'China'
        // https://en.wikipedia.org/wiki/Chengdu_J-20
    },
    {
        name: 'jet_001',
        theId: 'jet_001',
        texture: 'src/media/texture/prop/jet/jet_001.webp',
        sizeX: 200,
        country: 'Unknown'
    },
    {
        name: 'jet_002',
        theId: 'jet_002',
        texture: 'src/media/texture/prop/jet/jet_002.webp',
        sizeX: 200,
        country: 'Unknown'
    },
    {
        name: 'jet_003',
        theId: 'jet_003',
        texture: 'src/media/texture/prop/jet/jet_003.webp',
        sizeX: 200,
        country: 'Unknown'
    },
    {
        name: 'jet_004',
        theId: 'jet_004',
        texture: 'src/media/texture/prop/jet/jet_004.webp',
        sizeX: 200,
        country: 'Unknown'
    },
    {
        name: 'jet_005',
        theId: 'jet_005',
        texture: 'src/media/texture/prop/jet/jet_005.webp',
        sizeX: 200,
        country: 'Unknown'
    },
    {
        name: 'jet_006',
        theId: 'jet_006',
        texture: 'src/media/texture/prop/jet/jet_006.webp',
        sizeX: 200,
        country: 'Unknown'
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryMilitaryMales.js

let galleryMilitaryMales = [
    {
        name: 'usarmy001',
        theId: 'usmilitary_001',
        texture: 'src/media/texture/model/military/male/001.webp',
        sizeX: 190,
        className: 'characterStyle'
    },
    {
        name: 'usarmy002',
        theId: 'usmilitary_002',
        texture: 'src/media/texture/model/military/male/002.webp',
        sizeX: 190,
        className: 'characterStyle'
    },
    {
        name: 'usarmy003',
        theId: 'usmilitary_003',
        texture: 'src/media/texture/model/military/male/003.webp',
        sizeX: 190,
        className: 'characterStyle'
    },
    {
        name: 'usarmy004',
        theId: 'usmilitary_004',
        texture: 'src/media/texture/model/military/male/004.webp',
        sizeX: 190,
        className: 'characterStyle'
    },
    {
        name: 'usarmy005',
        theId: 'usmilitary_005',
        texture: 'src/media/texture/model/military/male/005.webp',
        sizeX: 190,
        className: 'characterStyle'
    },
    {
        name: 'army006',
        theId: 'military_006',
        texture: 'src/media/texture/model/military/male/006.webp',
        sizeX: 190,
        className: 'characterStyle'
    },
    {
        name: 'army007',
        theId: 'military_007',
        texture: 'src/media/texture/model/military/male/007.webp',
        sizeX: 190,
        className: 'characterStyle'
    },
    {
        name: 'army008',
        theId: 'military_008',
        texture: 'src/media/texture/model/military/male/008.webp',
        sizeX: 190,
        className: 'characterStyle'
    },
    {
        name: 'army009',
        theId: 'military_009',
        texture: 'src/media/texture/model/military/male/009.webp',
        sizeX: 190,
        className: 'characterStyle'
    },
    {
        name: 'army010',
        theId: 'military_010',
        texture: 'src/media/texture/model/military/male/010.webp',
        sizeX: 190,
        className: 'characterStyle'
    },
    {
        name: 'army011',
        theId: 'military_011',
        texture: 'src/media/texture/model/military/male/011.webp',
        sizeX: 190,
        className: 'characterStyle'
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryPeople.js

let galleryPeople = [
    {
        name: 'Bruce',
        theId: 'Bruce',
        texture: 'src/media/texture/model/people/Bruce.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Craig',
        theId: 'Craig',
        texture: 'src/media/texture/model/people/Craig.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Darren',
        theId: 'Darren',
        texture: 'src/media/texture/model/people/Darren.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Dave',
        theId: 'Dave',
        texture: 'src/media/texture/model/people/Dave.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Debra',
        theId: 'Debra',
        texture: 'src/media/texture/model/people/Debra.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Eric',
        theId: 'Eric',
        texture: 'src/media/texture/model/people/Eric.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Fred',
        theId: 'Fred',
        texture: 'src/media/texture/model/people/Fred.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'James',
        theId: 'James',
        texture: 'src/media/texture/model/people/James.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Joseph',
        theId: 'Joseph',
        texture: 'src/media/texture/model/people/Joseph.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Lauren',
        theId: 'Lauren',
        texture: 'src/media/texture/model/people/Lauren.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Linda',
        theId: 'Linda',
        texture: 'src/media/texture/model/people/Linda.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Mike',
        theId: 'Mike',
        texture: 'src/media/texture/model/people/Mike.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Mitch',
        theId: 'Mitch',
        texture: 'src/media/texture/model/people/Mitch.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Sam',
        theId: 'Sam',
        texture: 'src/media/texture/model/people/Sam.webp',
        sizeX: 100,
        className: 'characterStyle'
    },
    {
        name: 'Tom',
        theId: 'Tom',
        texture: 'src/media/texture/model/people/Tom.webp',
        sizeX: 100,
        className: 'characterStyle'
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryProps.js

let galleryProps = [
    {
        name: 'cardboard_box',
        theId: 'cardboard_box',
        texture: 'src/media/texture/prop/cardboard_box/cardboard_box.webp',
        sizeX: 150
    },
    {
        name: 'lantern',
        theId: 'lantern',
        texture: 'src/media/texture/prop/lantern/lantern.webp',
        sizeX: 150
    },
    {
        name: 'flashlight_001',
        theId: 'flashlight_001',
        texture: 'src/media/texture/prop/flashlight/flashlight.webp',
        sizeX: 200
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryTables.js

// galleryTables.js

let galleryTables = [
    {
        name: 'rectangle_table_001',
        theId: 'rectangle_table_001',
        texture: 'src/media/texture/prop/table/rectangle/rectangle_table_001.png',
        sizeX: 200
    },
    {
        name: 'prop_table_001',
        theId: 'prop_table_001',
        texture: 'src/media/texture/prop/table/round/prop_table_001.webp',
        sizeX: 200
    },
    {
        name: 'round_table_002',
        theId: 'round_table_002',
        texture: 'src/media/texture/prop/table/round/round_table_002.png',
        sizeX: 200
    },
    {
        name: 'round_table_003',
        theId: 'round_table_003',
        texture: 'src/media/texture/prop/table/round/round_table_003.png',
        sizeX: 200
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryTanks.js

// galleryTanks.js

let galleryTanks = [
    {
        name: 'M1_Abrams_Tank',
        theId: 'M1_Abrams_Tank',
        texture: 'src/media/texture/prop/tank/m1_abrams/m1_abrams.webp',
        sizeX: 200,
        country: 'America'
        // https://en.wikipedia.org/wiki/M1_Abrams
    },
    {
        name: 'russian_army_t-14_armata',
        theId: 'russian_army_t-14_armata',
        texture: 'src/media/texture/prop/tank/russian_army_t-14_armata/russian_army_t-14_armata.webp',
        sizeX: 200,
        country: 'Russia'
        // https://en.wikipedia.org/wiki/T-14_Armata
    },
    {
        name: 'china_type-99-mbt',
        theId: 'china_type-99-mbt',
        texture: 'src/media/texture/prop/tank/china_type-99-mbt/china_type-99-mbt.png',
        sizeX: 200,
        country: 'China'
    },
    {
        name: 'drone_tank_001',
        theId: 'drone_tank_001',
        texture: 'src/media/texture/prop/tank/drone_tanks/drone_tank_001.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'tank_001',
        theId: 'tank_001',
        texture: 'src/media/texture/prop/tank/tank_001.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'tank_002',
        theId: 'tank_002',
        texture: 'src/media/texture/prop/tank/tank_002.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'tank_003',
        theId: 'tank_003',
        texture: 'src/media/texture/prop/tank/tank_003.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'tank_004',
        theId: 'tank_004',
        texture: 'src/media/texture/prop/tank/tank_004.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'tank_005',
        theId: 'tank_005',
        texture: 'src/media/texture/prop/tank/tank_005.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'tank_006',
        theId: 'tank_006',
        texture: 'src/media/texture/prop/tank/tank_006.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'tank_007',
        theId: 'tank_007',
        texture: 'src/media/texture/prop/tank/tank_007.webp',
        sizeX: 200,
        country: 'America'
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// galleryYachts.js

// galleryYachts.js

let galleryYachts = [
    {
        name: 'yacht_001',
        theId: 'yacht_001',
        texture: 'src/media/texture/prop/yacht/yacht_001.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'yacht_002',
        theId: 'yacht_002',
        texture: 'src/media/texture/prop/yacht/yacht_002.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'yacht_003',
        theId: 'yacht_003',
        texture: 'src/media/texture/prop/yacht/yacht_003.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'yacht_004',
        theId: 'yacht_004',
        texture: 'src/media/texture/prop/yacht/yacht_004.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'yacht_005',
        theId: 'yacht_005',
        texture: 'src/media/texture/prop/yacht/yacht_005.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'yacht_006',
        theId: 'yacht_006',
        texture: 'src/media/texture/prop/yacht/yacht_006.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'yacht_007',
        theId: 'yacht_007',
        texture: 'src/media/texture/prop/yacht/yacht_007.webp',
        sizeX: 200,
        country: 'America'
    },
    {
        name: 'yacht_008',
        theId: 'yacht_008',
        texture: 'src/media/texture/prop/yacht/yacht_008.webp',
        sizeX: 200,
        country: 'America'
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuMenus.js

/*
menuMenus.js passes the string 'animationsArrayOfObjects' instead of the actual array variable to menuAnimationsArrayOfObjectsNICE(...), and animationsArrayOfObjects points timerName at boolean flags (leftAndRightFlag) rather than timer IDs.
*/

function menuMenus()
{
    if (ge("menuMenusId"))
    {
        ge("menuMenusId").remove();
    }

    let mainDiv = ce("div");
    mainDiv.className = 'interface';
    mainDiv.style.position = "fixed";
    mainDiv.style.left = 0 + "px";
    mainDiv.style.top = 22 + "px";
    mainDiv.style.zIndex = 1000;
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
    mainDiv.id = "menuMenusId";
    ba(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "_";
    theCloseX.className = "ourButton";
    theCloseX.style.position = "absolute";
    theCloseX.style.left = 0 + "px";
    theCloseX.style.top = -22 + "px";
    theCloseX.onclick = function()
    {
        clickSound();

        ge("menuMenusSubDivId").style.height = 0 + "px";
    };
    mainDiv.append(theCloseX);

    //-//

    let theMaximize = ce("button");
    theMaximize.textContent = "O";
    theMaximize.className = "ourButton";
    theMaximize.style.position = "absolute";
    theMaximize.style.left = 20 + "px";
    theMaximize.style.top = -22 + "px";
    theMaximize.onclick = function()
    {
        clickSound();
        ge("menuMenusSubDivId").style.height = 200 + "px";
    };
    mainDiv.append(theMaximize);

    //-//

    let subDiv = ce("div");
    subDiv.style.resize = "both";
    subDiv.style.height = 200 + "px";
    subDiv.id = "menuMenusSubDivId";
    subDiv.style.width = "180px";
    subDiv.style.marginLeft = "5px";
    subDiv.style.marginRight = "5px";
    subDiv.className = "scrolling";
    subDiv.style.display = 'flex';
    subDiv.style.flexDirection = 'column';
    subDiv.style.gap = 1 + 'px';
    subDiv.style.alignItems = 'flex-start';
    mainDiv.append(subDiv);

    //-//

    let electronicsBtn = ce("button");
    electronicsBtn.textContent = "Electronics";
    electronicsBtn.className = "ourButton";
    electronicsBtn.title = "galleryMaker";
    electronicsBtn.onmouseover = function()
    {
        hoverSound();
    };
    electronicsBtn.onclick = function()
    {
        clickSound();
        galleryMaker(galleryComponents);
        cl("galleryMaker");
    };
    subDiv.append(electronicsBtn);

    //-//

    let jetsButton = ce("button");
    jetsButton.textContent = "JETS";
    jetsButton.className = "ourButton";
    jetsButton.title = "galleryMaker";
    jetsButton.onmouseover = function()
    {
        hoverSound();
    };
    jetsButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryJets);
        cl("galleryMaker");
    };
    subDiv.append(jetsButton);

    //-//

    let tanksButton = ce("button");
    tanksButton.textContent = "TANKS";
    tanksButton.className = "ourButton";
    tanksButton.title = "galleryMaker";
    tanksButton.onmouseover = function()
    {
        hoverSound();
    };
    tanksButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryTanks);
        cl("galleryMaker");
    };
    subDiv.append(tanksButton);

    //-//

    let artilleryButton = ce("button");
    artilleryButton.textContent = "ARTILLERY";
    artilleryButton.className = "ourButton";
    artilleryButton.title = "galleryMaker";
    artilleryButton.onmouseover = function()
    {
        hoverSound();
    };
    artilleryButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryArtillery);
        cl("galleryMaker");
    };
    subDiv.append(artilleryButton);

    //-//

    let dronesMilitaryButton = ce("button");
    dronesMilitaryButton.textContent = "DRONES_MILITARY";
    dronesMilitaryButton.className = "ourButton";
    dronesMilitaryButton.title = "galleryMaker";
    dronesMilitaryButton.onmouseover = function()
    {
        hoverSound();
    };
    dronesMilitaryButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryDronesMilitary);
        cl("galleryMaker");
    };
    subDiv.append(dronesMilitaryButton);

    //-//

    let humveeButton = ce("button");
    humveeButton.textContent = "HUMVEES";
    humveeButton.className = "ourButton";
    humveeButton.title = "galleryMaker";
    humveeButton.onmouseover = function()
    {
        hoverSound();
    };
    humveeButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryHumvees, "humvee");
    };
    subDiv.append(humveeButton);

    //-//

    let jeepsButton = ce("button");
    jeepsButton.textContent = "JEEPS";
    jeepsButton.className = "ourButton";
    jeepsButton.title = "galleryMaker";
    jeepsButton.onmouseover = function()
    {
        hoverSound();
    };
    jeepsButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryJeeps, "jeep");
    };
    subDiv.append(jeepsButton);

    //-//

    let militaryMalesButton = ce("button");
    militaryMalesButton.textContent = "MILITARY_MALES";
    militaryMalesButton.className = "ourButton";
    militaryMalesButton.title = "galleryMaker";
    militaryMalesButton.onmouseover = function()
    {
        hoverSound();
    };
    militaryMalesButton.onclick = function()
    {
        clickSound();
        // we can use the specific gallery instead of using the everything array
        galleryMaker(galleryMilitaryMales, "military_males");
    };
    subDiv.append(militaryMalesButton);

    //-//

    let yachtsButton = ce("button");
    yachtsButton.textContent = "YACHTS";
    yachtsButton.className = "ourButton";
    yachtsButton.title = "galleryMaker";
    yachtsButton.onmouseover = function()
    {
        hoverSound();
    };
    yachtsButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryYachts, "yacht");
    };
    subDiv.append(yachtsButton);

    //-//

    let deskButton = ce("button");
    deskButton.textContent = "DESKS";
    deskButton.className = "ourButton";
    deskButton.title = "galleryMaker";
    deskButton.onmouseover = function()
    {
        hoverSound();
    };
    deskButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryDesks);
    };
    subDiv.append(deskButton);

    //-//

    let tablesButton = ce("button");
    tablesButton.textContent = "TABLES";
    tablesButton.className = "ourButton";
    tablesButton.title = "galleryMaker";
    tablesButton.onmouseover = function()
    {
        hoverSound();
    };
    tablesButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryTables);
    };
    subDiv.append(tablesButton);

    //-//

    let peopleButton = ce("button");
    peopleButton.textContent = "PEOPLE";
    peopleButton.className = "ourButton";
    peopleButton.title = "galleryMaker";
    peopleButton.onmouseover = function()
    {
        hoverSound();
    };
    peopleButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryPeople);
    };
    subDiv.append(peopleButton);

    //-//

    let charactersButton = ce("button");
    charactersButton.textContent = "CHARACTERS";
    charactersButton.className = "ourButton";
    charactersButton.title = "galleryMaker";
    charactersButton.onmouseover = function()
    {
        hoverSound();
    };
    charactersButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryCharacters);
        cl("galleryMaker");
    };
    subDiv.append(charactersButton);

    //-//

    let headButton = ce("button");
    headButton.textContent = "HEAD";
    headButton.className = "ourButton";
    headButton.title = "galleryMaker";
    headButton.onmouseover = function()
    {
        hoverSound();
    };
    headButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryHeads);
        cl("galleryMaker");
    };
    subDiv.append(headButton);

    //-//

    let bodyButton = ce("button");
    bodyButton.textContent = "BODY";
    bodyButton.className = "ourButton";
    bodyButton.title = "galleryMaker";
    bodyButton.onmouseover = function()
    {
        hoverSound();
    };
    bodyButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryBody);
        cl("galleryMaker");
    };
    subDiv.append(bodyButton);

    //-//

    let propsButton = ce("button");
    propsButton.textContent = "PROPS";
    propsButton.className = "ourButton";
    propsButton.title = "galleryMaker";
    propsButton.onmouseover = function()
    {
        hoverSound();
    };
    propsButton.onclick = function()
    {
        clickSound();
        galleryMaker(galleryProps);
        cl("galleryMaker");
    };
    subDiv.append(propsButton);

    //-//

    /*
    let hideMouseInfoButton = ce("button");
    hideMouseInfoButton.textContent = "Mouse Info OFF";
    hideMouseInfoButton.className = "ourButton";
    hideMouseInfoButton.title = "hideMouseInfo";
    hideMouseInfoButton.onmouseover = function()
    {
        hoverSound();
    };
    hideMouseInfoButton.onclick = function()
    {
        clickSound();
        hideMouseInfo();
        cl("hideMouseInfo");
    };
    subDiv.append(hideMouseInfoButton);

    //-//

    let mousePositionShowButton = ce("button");
    mousePositionShowButton.textContent = "Mouse Info ON";
    mousePositionShowButton.className = "ourButton";
    mousePositionShowButton.title = "mousePositionShow";
    mousePositionShowButton.onmouseover = function()
    {
        hoverSound();
    };
    mousePositionShowButton.onclick = function()
    {
        clickSound();
        mousePositionShow();
        cl("mousePositionShow");
    };
    subDiv.append(mousePositionShowButton);
    */

    //-//

    let mouseInfoToggle = false;

    let mouseInfoBtn = ce("button");
    mouseInfoBtn.textContent = "Mouse Info";
    mouseInfoBtn.className = "ourButton";
    mouseInfoBtn.title = "mouseInfoBtn";
    mouseInfoBtn.onmouseover = function()
    {
        // hover sound
        hoverSound();
    };
    mouseInfoBtn.onclick = function()
    {
        // click sound
        clickSound();

        if (mouseInfoToggle == false)
        {
            hideMouseInfo();
            cl("hideMouseInfo");
            mouseInfoBtn.style.fontWeight = 'normal';
            mouseInfoToggle = true;
        }
        else
        {
            mousePositionShow();
            cl("mousePositionShow");
            mouseInfoBtn.style.fontWeight = 'bold';
            mouseInfoToggle = false;
        }
    };
    subDiv.append(mouseInfoBtn);

    //-//

    let menuAnimationIconsButton = ce("button");
    menuAnimationIconsButton.textContent = "Animation Presets";
    menuAnimationIconsButton.className = "ourButton";
    menuAnimationIconsButton.title = "menuAnimationIcons";
    menuAnimationIconsButton.onmouseover = function()
    {
        hoverSound();
    };
    menuAnimationIconsButton.onclick = function()
    {
        clickSound();
        menuAnimationIcons();
        cl("menuAnimationIcons");
    };
    subDiv.append(menuAnimationIconsButton);

    //-//

    let menuCameraDivButton = ce("button");
    menuCameraDivButton.textContent = "CAMERA - Follow or Stay";
    menuCameraDivButton.className = "ourButton";
    menuCameraDivButton.title = "menuCameraDiv";
    menuCameraDivButton.onmouseover = function()
    {
        hoverSound();
    };
    menuCameraDivButton.onclick = function()
    {
        clickSound();
        menuCameraDiv();
        cl("menuCameraDiv");
    };
    subDiv.append(menuCameraDivButton);

    //-//

    let menuImageInfoButton = ce("button");
    menuImageInfoButton.textContent = "Get Image Data";
    menuImageInfoButton.className = "ourButton";
    menuImageInfoButton.title = "menuImageInfo";
    menuImageInfoButton.onmouseover = function()
    {
        hoverSound();
    };
    menuImageInfoButton.onclick = function()
    {
        clickSound();
        menuImageInfo();
        cl("menuImageInfo");
    };
    subDiv.append(menuImageInfoButton);

    //-//

    let neededButton = ce("button");
    neededButton.textContent = "Image Info";
    neededButton.className = "ourButton";
    neededButton.title = "needed";
    neededButton.onmouseover = function()
    {
        hoverSound();
    };
    neededButton.onclick = function()
    {
        clickSound();
        needed();
        cl("needed");
    };
    subDiv.append(neededButton);

    //-//

    let makeScriptEditorButton = ce("button");
    makeScriptEditorButton.textContent = "Make Script Editor";
    makeScriptEditorButton.className = "ourButton";
    makeScriptEditorButton.title = "makeScriptEditor";
    makeScriptEditorButton.onmouseover = function()
    {
        hoverSound();
    };
    makeScriptEditorButton.onclick = function()
    {
        clickSound();

        if (online == false)
        {
            makeScriptEditor();
        }
        else if (online == true)
        {
            alert('No Script Editor Online Yet');
        }
    };
    subDiv.append(makeScriptEditorButton);

    //-//

    let menuRightClickFlagButton = ce("button");
    menuRightClickFlagButton.textContent = "Right Click On or Off";
    menuRightClickFlagButton.className = "ourButton";
    menuRightClickFlagButton.title = "menuRightClickFlag";
    menuRightClickFlagButton.onmouseover = function()
    {
        hoverSound();
    };
    menuRightClickFlagButton.onclick = function()
    {
        clickSound();
        menuRightClickFlag();
        cl("menuRightClickFlag");
    };
    subDiv.append(menuRightClickFlagButton);

    //-//

    let menuVoiceLoopButton = ce("button");
    menuVoiceLoopButton.textContent = "Voice Loop Options";
    menuVoiceLoopButton.className = "ourButton";
    menuVoiceLoopButton.title = "menuVoiceLoop";
    menuVoiceLoopButton.onmouseover = function()
    {
        hoverSound();
    };
    menuVoiceLoopButton.onclick = function()
    {
        clickSound();
        menuVoiceLoop();
        cl("menuVoiceLoop");
    };
    subDiv.append(menuVoiceLoopButton);

    //-//

    let menuMoveRandomPlacesButton = ce("button");
    menuMoveRandomPlacesButton.textContent = "Move Players Around";
    menuMoveRandomPlacesButton.className = "ourButton";
    menuMoveRandomPlacesButton.title = "menuMoveRandomPlaces";
    menuMoveRandomPlacesButton.onmouseover = function()
    {
        hoverSound();
    };
    menuMoveRandomPlacesButton.onclick = function()
    {
        clickSound();
        menuMoveRandomPlaces();
        cl("menuMoveRandomPlaces");
    };
    subDiv.append(menuMoveRandomPlacesButton);

    //-//

    let menuAnimationsArrayOfObjectsNICEButton = ce("button");
    menuAnimationsArrayOfObjectsNICEButton.textContent = "ANIMATION Menu";
    menuAnimationsArrayOfObjectsNICEButton.className = "ourButton";
    menuAnimationsArrayOfObjectsNICEButton.title = "menuAnimationsArrayOfObjectsNICE";
    menuAnimationsArrayOfObjectsNICEButton.onmouseover = function()
    {
        hoverSound();
    };
    menuAnimationsArrayOfObjectsNICEButton.onclick = function()
    {
        clickSound();
        menuAnimationsArrayOfObjectsNICE('animationsArrayOfObjects', 'animation');
        cl("menuAnimationsArrayOfObjectsNICE");
    };
    subDiv.append(menuAnimationsArrayOfObjectsNICEButton);

    //-//

    let menuAnimationsArrayOfObjectsHereButton = ce("button");
    menuAnimationsArrayOfObjectsHereButton.textContent = "ANIMATION Details Menu";
    menuAnimationsArrayOfObjectsHereButton.className = "ourButton";
    menuAnimationsArrayOfObjectsHereButton.title = "menuAnimationsArrayOfObjectsHere";
    menuAnimationsArrayOfObjectsHereButton.onmouseover = function()
    {
        hoverSound();
    };
    menuAnimationsArrayOfObjectsHereButton.onclick = function()
    {
        clickSound();
        menuAnimationsArrayOfObjectsHere(animationsArrayOfObjects, 'animation');
        cl("menuAnimationsArrayOfObjectsHere");
    };
    subDiv.append(menuAnimationsArrayOfObjectsHereButton);

    //-//

    let menuScenesButton = ce("button");
    menuScenesButton.textContent = "SCENES";
    menuScenesButton.className = "ourButton";
    menuScenesButton.title = "menuScenes";
    menuScenesButton.onmouseover = function()
    {
        hoverSound();
    };
    menuScenesButton.onclick = function()
    {
        clickSound();

        menuScenes(scenes, 'something', 'Scenes', 'sfx_warp_001', 900, 540);

        cl("menuScenes");
    };
    subDiv.append(menuScenesButton);

    //-//

    let menuDropDownMenuButton = ce("button");
    menuDropDownMenuButton.textContent = "Maven COMIC BUBBLES";
    menuDropDownMenuButton.className = "ourButton";
    menuDropDownMenuButton.title = "menuDropDownMenu";
    menuDropDownMenuButton.onmouseover = function()
    {
        hoverSound();
    };
    menuDropDownMenuButton.onclick = function()
    {
        clickSound();
        menuDropDownMenu(greetings, 'maven', 'Greetings', 'sfx_warp_001', 200, 50);
        cl("menuDropDownMenu");
    };
    subDiv.append(menuDropDownMenuButton);

    //-//

    let menuTvLoopButton = ce("button");
    menuTvLoopButton.textContent = "TV - Gif Loop";
    menuTvLoopButton.className = "ourButton";
    menuTvLoopButton.title = "menuTvLoop";
    menuTvLoopButton.onmouseover = function()
    {
        hoverSound();
    };
    menuTvLoopButton.onclick = function()
    {
        clickSound();
        menuTvLoop();
        cl("menuTvLoop");
    };
    subDiv.append(menuTvLoopButton);

    //-//

    let menuGifButton = ce("button");
    menuGifButton.textContent = "TV - Gif Menu";
    menuGifButton.className = "ourButton";
    menuGifButton.title = "menuGif";
    menuGifButton.onmouseover = function()
    {
        hoverSound();
    };
    menuGifButton.onclick = function()
    {
        clickSound();
        menuGif(gifsLand, 'prop_tv_screen_dark', 'TV Programs', 'sfx_warp_001', 250, 0);
        cl("menuGif");
    };
    subDiv.append(menuGifButton);

    //-//

    let menuPlayMovieButton = ce("button");
    menuPlayMovieButton.textContent = "TV - Video";
    menuPlayMovieButton.className = "ourButton";
    menuPlayMovieButton.title = "menuPlayMovie";
    menuPlayMovieButton.onmouseover = function()
    {
        hoverSound();
    };
    menuPlayMovieButton.onclick = function()
    {
        clickSound();
        menuPlayMovie();
        cl("menuPlayMovie");
    };
    subDiv.append(menuPlayMovieButton);

    //-//

    let menuBackgroundMoviesFullButton = ce("button");
    menuBackgroundMoviesFullButton.textContent = "BG Movies - Full";
    menuBackgroundMoviesFullButton.className = "ourButton";
    menuBackgroundMoviesFullButton.title = "menuBgVideoFull";
    menuBackgroundMoviesFullButton.onmouseover = function()
    {
        hoverSound();
    };
    menuBackgroundMoviesFullButton.onclick = function()
    {
        clickSound();

        menuBgVideoFull(movies);
    };
    subDiv.append(menuBackgroundMoviesFullButton);

    //-//

    let menuBgMoviesSizedButton = ce("button");
    menuBgMoviesSizedButton.textContent = "Bg Movies - Sized";
    menuBgMoviesSizedButton.className = "ourButton";
    menuBgMoviesSizedButton.title = "menuBgVideoSized";
    menuBgMoviesSizedButton.onmouseover = function()
    {
        hoverSound();
    };
    menuBgMoviesSizedButton.onclick = function()
    {
        clickSound();

        menuBgVideoSized(movies);
    };
    subDiv.append(menuBgMoviesSizedButton);

    //-//

    let menuCharacterChooserInputButton = ce("button");
    menuCharacterChooserInputButton.textContent = "Input Drag from Drag Folder";
    menuCharacterChooserInputButton.className = "ourButton";
    menuCharacterChooserInputButton.title = "menuCharacterChooserInput";
    menuCharacterChooserInputButton.onmouseover = function()
    {
        hoverSound();
    };
    menuCharacterChooserInputButton.onclick = function()
    {
        clickSound();
        menuCharacterChooserInput();
        cl("menuCharacterChooserInput");
    };
    subDiv.append(menuCharacterChooserInputButton);

    //-//

    let menuZoomButton = ce("button");
    menuZoomButton.textContent = "Zoom";
    menuZoomButton.className = "ourButton";
    menuZoomButton.title = "menuZoom";
    menuZoomButton.onmouseover = function()
    {
        hoverSound();
    };
    menuZoomButton.onclick = function()
    {
        clickSound();
        menuZoom();
        cl("menuZoom");
    };
    subDiv.append(menuZoomButton);

    //-//

    let makeInputContainerButton = ce("button");
    makeInputContainerButton.textContent = "File Chooser";
    makeInputContainerButton.className = "ourButton";
    makeInputContainerButton.title = "makeInputContainer";
    makeInputContainerButton.onmouseover = function()
    {
        hoverSound();
    };
    makeInputContainerButton.onclick = function()
    {
        clickSound();
        makeInputContainer('true');
        cl("makeInputContainer");
    };
    subDiv.append(makeInputContainerButton);

    //-//

    let backgroundGifButton = ce("button");
    backgroundGifButton.textContent = "Animated Gif Background";
    backgroundGifButton.className = "ourButton";
    backgroundGifButton.title = "backgroundGif";
    backgroundGifButton.onmouseover = function()
    {
        hoverSound();
    };
    backgroundGifButton.onclick = function()
    {
        clickSound();
        backgroundGif('bgGifs', 0);
        cl("backgroundGif");
    };
    subDiv.append(backgroundGifButton);

    //-//

    let menuGifsButton = ce("button");
    menuGifsButton.textContent = "Gif Backgrounds";
    menuGifsButton.className = "ourButton";
    menuGifsButton.title = "Gif Background";
    menuGifsButton.onmouseover = function()
    {
        hoverSound();
    };
    menuGifsButton.onclick = function()
    {
        clickSound();
        menuGifs();
    };
    subDiv.append(menuGifsButton);

    //-//

    let bottomMenuButton = ce("button");
    bottomMenuButton.textContent = "Bottom Menu";
    bottomMenuButton.className = "ourButton";
    bottomMenuButton.title = "bottomMenu";
    bottomMenuButton.onmouseover = function()
    {
        hoverSound();
    };
    bottomMenuButton.onclick = function()
    {
        clickSound();
        bottomMenu();
        cl("bottomMenu");
    };
    subDiv.append(bottomMenuButton);

    //-//

    let selectorButton = ce("button");
    selectorButton.textContent = "SELECTOR";
    selectorButton.className = "ourButton";
    selectorButton.title = "makeButtonsForEachCharacter";
    selectorButton.onmouseover = function()
    {
        hoverSound();
    };
    selectorButton.onclick = function()
    {
        clickSound();
        makeButtonsForEachCharacter();
    };
    subDiv.append(selectorButton);

    //-//

    let bgFitButton = ce("button");
    bgFitButton.textContent = "BG FIT";
    bgFitButton.className = "ourButton";
    bgFitButton.title = "makeBgFit";
    bgFitButton.onmouseover = function()
    {
        hoverSound();
    };
    bgFitButton.onclick = function()
    {
        clickSound();

        let bg = ge("theBgId");
        bg.style.width = "100%";
        bg.style.height = "100%";
        bg.style.objectFit = "cover";
        bg.style.objectPosition = "center";
    };
    subDiv.append(bgFitButton);

    //-//

    // set initial height to minimized
    // ge("menuMenusSubDivId").style.height = 0 + "px";
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menuMenus.js

/*
function menuMenus()
{
    if (ge("menuMenusId"))
    {
        ge("menuMenusId").remove();
    }

    let mainDiv = ce("div");
    mainDiv.style.position = "fixed";
    mainDiv.style.left = 0 + "px";
    mainDiv.style.top = 22 + "px";
    mainDiv.style.zIndex = 1000;
    mainDiv.style.backgroundColor = "rgba(0, 0, 0, 0.4)";
    mainDiv.id = "menuMenusId";
    ba(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "_";
    theCloseX.className = "ourButton";
    theCloseX.style.position = "absolute";
    theCloseX.style.left = 0 + "px";
    theCloseX.style.top = -22 + "px";
    theCloseX.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);

        // minimize height of the window to show only _ and □
        ge("menuMenusSubDivId").style.height = 0 + "px";
    };
    mainDiv.append(theCloseX);

    //-//

    let theMaximize = ce("button");
    theMaximize.textContent = "□";
    theMaximize.className = "ourButton";
    theMaximize.style.position = "absolute";
    theMaximize.style.left = 30 + "px";
    theMaximize.style.top = -22 + "px";
    theMaximize.onclick = function()
    {
        playSound("sfx_warp_001", 1.0);

        ge("menuMenusSubDivId").style.height = 200 + "px";
    };
    mainDiv.append(theMaximize);

    //-//

    let subDiv = ce("div");
    subDiv.style.float = "left";
    subDiv.style.overflowY = "auto";
    subDiv.style.resize = "both";
    subDiv.style.height = 200 + "px";
    subDiv.id = "menuMenusSubDivId";
    subDiv.style.minWidth = "290px";
    subDiv.style.marginLeft = "auto";
    subDiv.style.marginRight = "auto";
    subDiv.className = "scrolling";
    mainDiv.append(subDiv);

    //-//

    for (let x = 0; x < theFunctions.length; x++)
    {
        let theButton = ce("button");
        theButton.textContent = theFunctions[x].description;
        theButton.style.display = "flex";
        theButton.style.flexDirection = "row";
        theButton.className = "ourButton";
        theButton.title = theFunctions[x].fullName;
        theButton.onmouseover = function()
        {
            hoverSound();
        };

        //if using only function names
        //theButton.onclick = function() { e v a l(""+theFunctions[x]+"" + "()" + ";"); cl(""+theFunctions[x]+"" +"()"); };

        theButton.onclick = function()
        {
            clickSound();

            // replaced with safer way
            e v a l(""+theFunctions[x].name+"" + ";");

            cl(""+theFunctions[x].name+"");
        };

        // ""+theFunctions[x]+""+"()";};

        // the buttons create menus
        subDiv.append(theButton);

        ge("menuMenusSubDivId").style.height = 0 + "px";
    }
}
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// menu_theFunctions.js

let theFunctions = [
    {
        name: "makeButtonsForEachCharacter()",
        fullName: "makeButtonsForEachCharacter",
        description: "SELECTOR"
    },

    {
        name: "menuBackground(house_001, 'theBgId', 'Backgrounds', 'sfx_warp_001', 550, 0, 'house_001', 'inside')",
        fullName: "menuBackground",
        description: "BACKGROUNDS"
    },
    
    {
        name: "galleryMaker(galleryCharacters)",
        fullName: "galleryMaker",
        description: "CHARACTERS"
    },

    {
        name: "galleryMaker(galleryHeads)",
        fullName: "galleryMaker",
        description: "HEAD"
    },

    {
        name: "galleryMaker(galleryBody)",
        fullName: "galleryMaker",
        description: "BODY"
    },

    {
        name: "galleryMaker(galleryProps)",
        fullName: "galleryMaker",
        description: "PROPS"
    },

    {
        name: "galleryMaker(galleryJets)",
        fullName: "galleryMaker",
        description: "JETS"
    },

    {
        name: "galleryMaker(galleryTanks)",
        fullName: "galleryMaker",
        description: "TANKS"
    },

    {
        name: "galleryMaker(galleryArtillery)",
        fullName: "galleryMaker",
        description: "ARTILLERY"
    },

    {
        name: "galleryMaker(galleryDronesMilitary)",
        fullName: "galleryMaker",
        description: "DRONES_MILITARY"
    },

    {
        name: "galleryMaker(galleryMilitaryMales)",
        fullName: "galleryMaker",
        description: "MILITARY_MALES"
    },

    {
        name: "hideMouseInfo()",
        fullName: "hideMouseInfo",
        description: "Mouse Info OFF"
    },

    {
        name: "mousePositionShow()",
        fullName: "mousePositionShow",
        description: "Mouse Info ON"
    },

    {
        name: "menuAnimationIcons()",
        fullName: "menuAnimationIcons",
        description: "Animation Presets"
    },
    
    {
        name: "menuCameraDiv()",
        fullName: "menuCameraDiv",
        description: "CAMERA - Follow or Stay"
    },

    {
        name: "menuImageInfo()",
        fullName: "menuImageInfo",
        description: "Get Image Data"
    },

    {
        name: "needed()",
        fullName: "needed",
        description: "Image Info"
    },

    {
        name: "makeScriptEditor()",
        fullName: "makeScriptEditor",
        description: "Make Script Editor"
    },

    {
        name: "menuRightClickFlag()",
        fullName: "menuRightClickFlag",
        description: "Right Click On or Off"
    },
    
    {
        name: "menuVoiceLoop()",
        fullName: "menuVoiceLoop",
        description: "Voice Loop Options"
    },

    {
        name: "menuMoveRandomPlaces()",
        fullName: "menuMoveRandomPlaces",
        description: "Move Players Around"
    },

    {
        name: "menuChangeTextureOfCharacter()",
        fullName: "menuChangeTextureOfCharacter",
        description: "Change the Texture of the Character"
    },
    
    {
        name: "menuAnimationsArrayOfObjectsNICE('animationsArrayOfObjects', 'animation')",
        fullName: "menuAnimationsArrayOfObjectsNICE",
        description: "ANIMATION Menu"
    },
    
    {
        name: "menuAnimationsArrayOfObjectsHere(animationsArrayOfObjects, 'animation')",
        fullName: "menuAnimationsArrayOfObjectsHere",
        description: "ANIMATION Details Menu"
    },

    {
        name: "menuCharacterTexture(ayan_clothes_blue, 'ayan', 'ayan_clothes_blue', 'ayan1', 'Ayan', 'sfx_warp_001', 700, 0)",
        fullName: "menuCharacterTexture",
        description: "CHARACTER - Texture Change"
    },
    
    {
        name: "menuScenes(scenes, 'something', 'Scenes', 'sfx_warp_001', 900, 540)",
        fullName: "menuScenes",
        description: "SCENES"
    },

    {
        name: "menuDropDownMenu(greetings, 'maven', 'Greetings', 'sfx_warp_001', 200, 50)",
        fullName: "menuDropDownMenu",
        description: "Maven COMIC BUBBLES"
    },

    {
        name: "menuTvLoop()",
        fullName: "menuTvLoop",
        description: "TV - Gif Loop"
    },

    {
        name: "menuGif(gifsLand, 'prop_tv_screen_dark', 'TV Programs', 'sfx_warp_001', 250, 0)",
        fullName: "menuGif",
        description: "TV - Gif Menu"
    },

    {
        name: "bottomMenu()",
        fullName: "bottomMenu",
        description: "Bottom Menu"
    },

    {
        name: "menuBgVideoFull('full', movies, 'sfx_warp_001')",
        fullName: "menuBgVideoFull",
        description: "TV - Background Movie Menu - Full"
    },

    {
        name: "menuBgVideoFull('sized', movies, 'tvMovies', 'Menu Background Movies Size', 'sfx_warp_001', 250, 0)",
        fullName: "menuBgVideoFull",
        description: "TV - Background Movie Menu - Sized"
    },

    {
        name: "backgroundGif('bgGifs', 0)",
        fullName: "backgroundGif",
        description: "Animated Gif Background"
    },

    {
        name: "menuPlayMovie()",
        fullName: "menuPlayMovie",
        description: "TV - Video"
    },

    {
        name: "menuCharacterChooserInput()",
        fullName: "menuCharacterChooserInput",
        description: "MODEL - Choose or Drag Character"
    },

    {
        name: "menuZoom()",
        fullName: "menuZoom",
        description: "Zoom"
    },

    {
        name: "makeInputContainer('true')",
        fullName: "makeInputContainer",
        description: "makeInputContainer"
    },

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// preventRightClick.js

function preventRightClick(e)
{
    e.preventDefault();
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// rightClickOff.js

function rightClickOff()
{
    document.addEventListener('contextmenu', preventRightClick);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// rightClickOn.js

function rightClickOn()
{
    document.removeEventListener('contextmenu', preventRightClick);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// mousePos.js

function mousePos()
{
    let mouseX = event.pageX;
    let mouseY = event.pageY;

    let mouseObject = [mouseX, mouseY];

    let mousePos = "X " + mouseX + " Y " + mouseY;

    if (ge("mousePosInfoLeft"))
    {
        ge("mousePosInfoLeft").textContent = mousePos;

        return mouseObject;
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// mousePositionShow.js

function hideMouseInfo()
{
    if (ge("mousePositionShowId"))
    {
        ge("mousePositionShowId").remove();
    }
}

function mousePositionShow(whichId)
{
    if (ge("mousePositionShowId"))
    {
        ge("mousePositionShowId").remove();
    }

    let mainDiv = ce("div");
    mainDiv.className = 'interface';
    mainDiv.style.position = "absolute";
    mainDiv.style.left = 80 + "px";
    mainDiv.style.top = 0 + "px";
    mainDiv.id = "mousePositionShowId";
    mainDiv.title = "mousePositionShow()";
    mainDiv.style.zIndex = 1000;
    // remove menu when right clicked
    mainDiv.oncontextmenu = function()
    {
        ge("mousePositionShowId").remove();
    };
    ba(mainDiv);

    //-//

    let thePanel = ce("div");
    thePanel.style.position = "fixed";
    thePanel.id = "theInfoId";
    thePanel.style.height = 10 + "px";
    thePanel.style.backgroundColor = "rgb(0, 0, 0)";
    thePanel.style.borderStyle = "solid";
    thePanel.style.borderWidth = 1 + "px";
    thePanel.style.padding = 5 + "px";
    thePanel.style.color = "rgb(70, 70, 70)";
    thePanel.style.fontFamily = "arial";
    thePanel.style.fontSize = 13 + "px";
    thePanel.style.opacity = "0.9";
    mainDiv.append(thePanel);

    //-//

    let mousePosDiv = ce('div');
    mousePosDiv.id = "mousePosInfoLeft";
    thePanel.append(mousePosDiv);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// moveByTime.js

function moveByTime(whichId)
{
    let theTime = performance.now();

    if (theTime > 10000)
    {
        alert("Hi");
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// moveCharactersInARow.js

function moveCharactersInARow()
{
    let theCharacters = document.getElementsByTagName("img");

    for (let x = 0; x < theCharacters.length; x++)
    {
        if (theCharacters[x].getAttribute('id') != "theBgId" && theCharacters[x].getAttribute('id') != "zoomIcon" && theCharacters[x].getAttribute('class') != "propStyle")
        {
            ge(theCharacters[x].getAttribute('id')).style.top = 400 + "px";
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// moveElement.js

function moveElement(whichId)
{
    let offsetWidth = ge(whichId).getBoundingClientRect().width;

    let offsetHeight = ge(whichId).getBoundingClientRect().height;

    let mouseX = event.pageX;
    let mouseY = event.pageY;

    let theElement = ge(whichId);
    theElement.style.left = mouseX - offsetWidth / 2 + "px";
    theElement.style.top = mouseY - offsetHeight / 2 + "px";
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// moveObject.js

// move object
function moveObject(whichId)
{
    let theObject = ge(whichId);

    let names = mousePos();

    let x = names[0] - 70;
    let y = names[1] - 200 ;

    theObject.style.left = x + 'px';
    theObject.style.top = y + 'px';

    ourPlayer.x = x;
    ourPlayer.y = y;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// moveRandomPlaces.js

function moveRandomPlacesX(whichAmount)
{
    cl(whichAmount);

    let theCharacters = document.getElementsByTagName("img");

    for (let x = 0; x < theCharacters.length; x++)
    {
        if (theCharacters[x].getAttribute('id') != "theBgId" && theCharacters[x].getAttribute('id') != "zoomIcon" && theCharacters[x].getAttribute('class') != "propStyle")
        {
            ge(theCharacters[x].getAttribute('id')).style.left = Math.floor(Math.random() * whichAmount) + "px";
        }
    }
}

function moveRandomPlacesY(whichAmount)
{
    let theCharacters = document.getElementsByTagName("img");

    for (let x = 0; x < theCharacters.length; x++)
    {
        if (theCharacters[x].getAttribute('id') != "theBgId" && theCharacters[x].getAttribute('id') != "zoomIcon" && theCharacters[x].getAttribute('class') != "propStyle")
        {
            ge(theCharacters[x].getAttribute('id')).style.top = Math.floor(Math.random() * whichAmount) + "px";
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// moveThisId.js

function moveThisId(whichId)
{
    idToMove = whichId;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// rotate.js

function rotateSlider(whichId, whichSlider, whichOutput)
{
    let theValue = ge(whichSlider).value;

    // output the value to the div
    ge(whichOutput).textContent = theValue;

    ge(whichId).style.rotate = theValue + "deg";

    ge("rotateTextarea").value = theValue;
}

function rotate(whichId, whichDegree)
{
    if (whichDegree == "0")
    {
        ge(whichId).style.rotate = "0deg";
    }
    if (whichDegree == "45")
    {
        ge(whichId).style.rotate = "45deg";
    }
    if (whichDegree == "90")
    {
        ge(whichId).style.rotate = "90deg";
    }
    if (whichDegree == "180")
    {
        ge(whichId).style.rotate = "180deg";
    }
    if (whichDegree == "270")
    {
        ge(whichId).style.rotate = "270deg";
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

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

        // Common defaults for all scene elements
        let itemId = item.theId || item.name || ('sceneItem_' + x);
        let posX = (item.theX !== undefined) ? item.theX : 0;
        let posY = (item.theY !== undefined) ? item.theY : 0;
        
        /*
        let layer = (item.theLayer !== undefined) ? item.theLayer : ((item.theZindex !== undefined) ? item.theZindex : 5);
        */

        let defaultLayer = (item.category === 'background') ? 1 : 5;
        let layer = (item.theLayer !== undefined) ? item.theLayer : ((item.theZindex !== undefined) ? item.theZindex : defaultLayer);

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
            theImage.src = item.texture || '';
            theImage.className = item.className || 'propStyle';
            theImage.style.position = 'absolute';
            theImage.style.left = posX + 'px';
            theImage.style.top = posY + 'px';
            theImage.style.width = (item.sizeX || 150) + 'px';
            theImage.style.zIndex = layer;
            theImage.style.opacity = (item.theOpacity !== undefined) ? item.theOpacity : 1;
            theImage.style.rotate = item.rotationAmount || '0deg';

            if (item.sizeY)
            {
                theImage.style.height = item.sizeY + 'px';
            }

            if (item.kind)
            {
                theImage.style.objectFit = item.kind;
            }

            // Combine flips cleanly so horizontal + vertical don't overwrite each other
            let scaleX = item.flipHorizontal ? -1 : 1;
            let scaleY = item.flipVertical ? -1 : 1;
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
            videoElement.className = item.className || 'propStyle';
            videoElement.style.position = 'absolute';
            videoElement.style.left = posX + 'px';
            videoElement.style.top = posY + 'px';
            videoElement.style.zIndex = layer;
            videoElement.style.width = (item.sizeX || 300) + 'px';
            videoElement.style.height = 'auto';
            videoElement.style.objectFit = 'cover';
            videoElement.loop = true;
            videoElement.muted = true;
            ba(videoElement);

            let videoSource = ce('source');
            videoSource.src = item.theUrl || item.texture;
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
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scenes.js

let scenes = [
    {
        name: 'scene_led_circuit_001',
        obj: scene_led_circuit_001
    },

    {
        name: 'scene_beach_001',
        obj: scene_beach_001
    },

    {
        name: 'scene_desert_001',
        obj: scene_desert_001
    },

    {
        name: 'scene_kitchen_001',
        obj: scene_kitchen_001
    },

    {
        name: 'scene_tv_room_001',
        obj: scene_tv_room_001
    },

    {
        name: 'scene_gym_001',
        obj: scene_gym_001
    },

    {
        name: 'scene_apartment_001',
        obj: scene_apartment_001
    },

    {
        name: 'scene_theater',
        obj: scene_theater
    },

    {
        name: 'scene_woods_002',
        obj: scene_woods_002
    }
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_apartment_001.js

let scene_apartment_001  = [
    {
        // scene info
        scene: "scene_apartment_001",
        sceneTitle: "Apartment",
        description: "A nice apartment",

        daySetting: 1.0,
        nightSetting: 0.3
    },

    {
        // sound to play
        soundFile: "furnace_001.mp3",

        // actions
        actions: "actions_kitchen",
    },

    {
        // positioned wherever main character was located in the previous scene
        //theIdToMove: "ayan1",

        // background texture
        type: "jpg",
        category: "background",
        className: "theBackground2",
        name: "Apartment",
        texture: "src/media/texture/background/apartment_001/001.webp",
        theZindex: 1,
        theId: "theBgId",
        sizeX: 900,
        theX: 0,
        theY: 0,
        tileLevel: true
    },

    {
        type: "webp",
        category: "character",
        name: "ayan",
        texture: "src/media/texture/model/ayan/standing/model_ayan_standing_right.webp",
        theId: "ayan",
        sizeX: 150,
        theX: 138,
        theY: 96,
        theLayer: 4,
        flipHorizontal: true,
        flipVertical: false,
        rotationAmount: 0 + "deg",
        className: "characterStyle",
        theBrightness: 1.0,
        theContrast: 1.3,
        theHue: 0,
        theSaturation: 0.5,
        theBlur: 0,
        theInvert: 0,
        theGrayscale: 0,
        theSepia: 0,
        theDropShadowX: "10px",
        theDropShadowY: "10px",
        theDropShadowBlurRadius: "10px",
        theDropShadowColor: "black",
    },

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_apartment_001_actions.js

function scene_apartment_001_actions()
{
    if (ge('ayan'))
    {
        cl('ayan is here');
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_beach_001.js

let scene_beach_001  = [
{
    // scene info
    scene: "scene_beach_001",
    sceneTitle: "Nice Beach",
    description: "Sunny Day Beach",
    daySetting: 1.0,
    nightSetting: 0.3,
    // theIdToMove: "ronald",
    // background texture
    type: "mp4",
    category: "background",
    className: "theBackground2", //characterStyle
    name: "beach 001",
    texture: "src/media/video/bg/ocean/beach_waves.mp4",
    theUrl: "src/media/video/bg/ocean/beach_waves.mp4",
    theLayer: 2,
    sizeX: "1000",
    theId: "theBgId",
    theX: 0,
    theY: 0,
},

// character - ayan1
{
    type: "webp",
    category: "character",
    name: "ayan1",
    texture: "src/media/texture/model/ayan/standing/model_ayan_standing_right.webp",
    theId: "ayan1",
    sizeX: 71,
    theX: 431,
    theY: 148,
    flipHorizontal: true,
    flipVertical: false,
    className: "characterStyle",
    theLayer: 4,
    rotationAmount: 0 + "deg",
    theBrightness: 1.0,
    theContrast: 1.3,
    theHue: 0,
    theSaturation: 0.5,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "20px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
},

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_beach_001_actions.js

function scene_beach_001_actions()
{
    ge("theBgId").play();

    if (ge('ayan1'))
    {
        cl('Ayan1 is here at the Beach');
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_desert_001.js

let scene_desert_001 = [
{
    // scene info
    scene: "scene_desert_001",
    sceneTitle: "desert",
    description: "The Desert",

    daySetting: 1.0,
    nightSetting: 0.4
},

{
    // theIdToMove: "ayan1",

    // background texture
    type: "webp",
    category: "background",
    className: "",
    name: "The background",
    texture: "src/media/texture/background/desert/001.webp",
    theId: "theBgId",
    theLayer: 1,
    sizeX: 1000,
    theX: 0,
    theY: -100,
    rotationAmount: 0 + "deg",
    theContrast: 1.0,
    theBrightness: 1.0,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
    tileLevel: false,
    daySetting: 1.0,
    nightSetting: 0.3
},

{
    type: "webp",
    category: "prop",
    className: "propStyle",
    name: "china_j-20",
    texture: "src/media/texture/prop/jet/china_j-20/china_j-20.webp",
    theId: "china_j-20",
    theLayer: 5,
    sizeX: 150,
    theX: 350,
    theY: 125,
    rotationAmount: 0 + "deg",
    theContrast: 1.0,
    theBrightness: 1.0,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "1.1px",
    theDropShadowY: "6.7px",
    theDropShadowBlurRadius: "4.1px",
    theDropShadowColor: "black",
},

{
    type: "webp",
    category: "prop",
    className: "propStyle",
    name: "f-35a_lightning_II_joint_strike_fighter.",
    texture: "src/media/texture/prop/jet/f-35a_lightning_II_joint_strike_fighter/f-35a_lightning_II_joint_strike_fighter.webp",
    theId: "f-35a_lightning_II_joint_strike_fighter.",
    theLayer: 1,
    sizeX: 256,
    theX: 1068,
    theY: 92,
    rotationAmount: 0 + "deg",
    theContrast: 1.0,
    theBrightness: 1.0,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "2px",
    theDropShadowY: "5px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
},

{
    type: "webp",
    category: "prop",
    className: "propStyle",
    name: "f16_fighting_falcon",
    texture: "src/media/texture/prop/jet/f16_fighting_falcon/f16_fighting_falcon.webp",
    theId: "f16_fighting_falcon",
    theLayer: 5,
    sizeX: 150,
    theX: 533,
    theY: 55,
    rotationAmount: 28 + "deg",
    theContrast: 1.0,
    theBrightness: 1.0,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "2.9px",
    theDropShadowY: "1.4px",
    theDropShadowBlurRadius: "2.6px",
    theDropShadowColor: "black",
},

{
    type: "webp",
    category: "prop",
    className: "propStyle",
    name: "russian_army_t-14_armata",
    texture: "src/media/texture/prop/tank/russian_army_t-14_armata/russian_army_t-14_armata.webp",
    theId: "russian_army_t-14_armata",
    theLayer: 1,
    sizeX: 256,
    theX: 365,
    theY: 442,
    rotationAmount: 0 + "deg",
    theContrast: 1.3,
    theBrightness: 1.0,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
},

{
    type: "webp",
    category: "prop",
    className: "propStyle",
    name: "china_type-99-mbt",
    texture: "src/media/texture/prop/tank/china_type-99-mbt/china_type-99-mbt.png",
    theId: "china_type-99-mbt",
    theLayer: 1,
    sizeX: 200,
    theX: 615,
    theY: 401,
    rotationAmount: 0 + "deg",
    theContrast: 1.3,
    theBrightness: 1.0,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "1.1px",
    theDropShadowY: "6.7px",
    theDropShadowBlurRadius: "3.1px",
    theDropShadowColor: "black",
},

{
    type: "webp",
    category: "prop",
    className: "propStyle",
    name: "m1_abrams",
    texture: "src/media/texture/prop/tank/m1_abrams/m1_abrams.webp",
    theId: "m1_abrams",
    theLayer: 1,
    sizeX: 76,
    theX: 115,
    theY: 169,
    rotationAmount: 0 + "deg",
    theContrast: 1.3,
    theBrightness: 1.0,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
},

{
    type: "webp",
    category: "prop",
    className: "propStyle",
    name: "howitzer_m119_105mm",
    texture: "src/media/texture/prop/artillery/howitzer/howitzer_m119_105mm/howitzer_m119_105mm.webp",
    theId: "howitzer_m119_105mm",
    theLayer: 1,
    sizeX: 300,
    theX: 941,
    theY: 382,
    rotationAmount: 0 + "deg",
    theContrast: 1.3,
    theBrightness: 1.0,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
},

{
    type: "webp",
    category: "prop",
    className: "propStyle",
    name: "m224_60mm",
    texture: "src/media/texture/prop/artillery/motar/m224_60mm/m224_60mm.webp",
    theId: "m224_60mm",
    theLayer: 1,
    sizeX: 300,
    theX: 692,
    theY: 480,
    rotationAmount: 0 + "deg",
    theContrast: 1.3,
    theBrightness: 1.0,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
},

{
    type: "webp",
    category: "prop",
    className: "propStyle",
    name: "mq-1c_warrior",
    texture: "src/media/texture/prop/drones/military/mq-1c_warrior/mq-1c_warrior.webp",
    theId: "mq-1c_warrior",
    theLayer: 1,
    sizeX: 76,
    theX: 270,
    theY: 8,
    rotationAmount: 0 + "deg",
    theContrast: 1.3,
    theBrightness: 1.0,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "0px",
    theDropShadowY: "0px",
    theDropShadowBlurRadius: "2.6px",
    theDropShadowColor: "black",
},
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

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

// scene_events.js

// note: scene actions are now handled in separate scripts.

function sceneEvents(whichArray, x)
{
    // to know which scene is selected
    THE_SCENE = whichArray[x].name;

    cl(THE_SCENE);

    if (THE_SCENE == "scene_beach_001")
    {
        cl('Beach 001');

        ge("theBgId").play();
    }

    if (THE_SCENE == "scene_tv_room_001")
    {
        //tvRoom001();

        if (ge('bgVideo'))
        {
            ge("bgVideo").play();
        }

        comicBubbleTargetIdArrayOfObjects("ayan1", greetingMessage, 0);
    }

    if (THE_SCENE == "scene_kitchen_001")
    {
        cl('Kitchen 001');

        ge("bgVideo").play();
    }

    if (THE_SCENE == "scene_tv_room_001")
    {
        cl('tv room 001');
        scene_tv_room_001_actions();
    }

    if (THE_SCENE == "scene_gym_001")
    {
        cl('scene gym 001');

        if (ge("ayan"))
        {
            ge("ayan").onclick = function()
            {
                setInterval(function()
                {
                    cl('test');
                }, 2000);
            }
        }
    }

    //-//

    if (THE_SCENE == "scene_apartment_001")
    {
        cl('Apartment 001');
    }

    if (THE_SCENE != "scene_theater_001")
    {
        if (ge('tvMovies'))
        {
            ge("tvMovies").play();
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_gym_001.js

let scene_gym_001 = [
    {
        scene: "scene_gym_001",
        sceneTitle: "Gym",
        description: "Gym with Weights",

        daySetting: 1.0,
        nightSetting: 0.4
    },

    {
        // background texture
        type: "jpg",
        category: "background",
        className: "theBackground2",
        name: "The background",
        texture: "src/media/texture/background/gym/gym_001.webp",
        theId: "theBgId",
        sizeX: 800,
        theX: 0,
        theY: 0,
        theContrast: "1.5",
        theBrightness: "0.6",
        tileLevel: false
    },
    
    // character - ayan1
    {
        type: "webp",
        category: "character",
        name: "ayan",
        texture: "src/media/texture/model/ayan/standing/model_ayan_standing_right.webp",
        theId: "ayan",
        sizeX: 25,
        theX: 360,
        theY: 233,
        flipHorizontal: false,
        flipVertical: false,
        className: "characterStyle",
        theLayer: 6,
        //rotationAmount: 90 + "deg", 
        theBrightness: 1.0,
        theContrast: 1.3,
        theHue: 0,
        theSaturation: 0.5,
        theBlur: 0,
        theInvert: 0,
        theGrayscale: 0,
        theSepia: 0,
        theDropShadowX: "10px",
        theDropShadowY: "10px",
        theDropShadowBlurRadius: "10px",
        theDropShadowColor: "black",
    },  
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_gym_001_actions.js

function scene_gym_001_actions()
{
    if (ge('ayan'))
    {
        cl('Ayan is here at the Gym');
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_kitchen_001.js

let kitchen_saturation = 0.7;

let scene_kitchen_001  = [
{
    // scene info
    scene: "scene_kitchen_001",
    sceneTitle: "Kitchen",
    description: "Kitchen scene",

    daySetting: 1.0,
    nightSetting: 0.3
},

{
    // sound to play
    soundFile: "furnace_001.mp3",

    // actions
    actions: "actions_kitchen",
},

{
    // background texture
    type: "mp4",
    category: "background",
    className: "theBackground2",
    name: "Beach Scene",
    texture: "src/media/texture/background/hotel/hotel_001.png",
    theUrl: "src/media/video/bg/ocean/beach_waves.mp4",
    theZindex: 0,
    theId: "bgVideo",
    sizeX: 1000,
    theX: 0,
    theY: 0,
},

{
    // positioned wherever main character was located in the previous scene
    //theIdToMove: "ayan1",

    // background texture
    type: "webp",
    category: "background",
    /*className: "theBackground2",*/
    name: "Kitchen",
    texture: "src/media/texture/background/living_room/nice_001.webp",
    theId: "theBgId",
    theLayer: 1,
    sizeX: 800,
    theX: -10,
    theY: -10,
    rotationAmount: 0 + "deg",
    flipHorizontal: false,
    flipVertical: false,
    tileLevel: true,
    theOpacity: 1.0,
    theContrast: 1.0,
    theBrightness: 0.8,
    theHue: 0,
    theSaturation: 1.0,
    theGrayscale: 0,
    theBlur: 0,
    theInvert: 0,
    theSepia: 0,
    theDropShadowX: "5px",
    theDropShadowY: "5px",
    theDropShadowBlurRadius: "15px",
    theDropShadowColor: "black",
},

// character - ayan1
{
    type: "webp",
    category: "character",
    name: "ayan1",
    texture: "src/media/texture/model/ayan/standing/model_ayan_standing_right.webp",
    theId: "ayan1",
    sizeX: 94,
    theX: 140,
    theY: 160,
    flipHorizontal: false,
    flipVertical: false,
    className: "characterStyle",
    theLayer: 5,
    rotationAmount: 0 + "deg",

    /*
    theBrightness: 1.0,
    theContrast: 1.3,
    theHue: 0,
    theSaturation: 0.5,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "5px",
    theDropShadowY: "5px",
    theDropShadowBlurRadius: "15px",
    theDropShadowColor: "black",
    */
},

/*
// character - ayan1 arm
{
    type: "webp",
    category: "character",
    name: "ayan1",
    texture: "src/media/texture/model/ayan/standing/model_ayan_standing_armRight.webp",
    theId: "ayan1armRight",
    sizeX: 90,
    theX: 215,
    theY: 100,
    flipHorizontal: false,
    flipVertical: false,
    className: "characterStyle",
    theLayer: 5,
    rotationAmount: -5 + "deg",

    theBrightness: 1.0,
    theContrast: 1.3,
    theHue: 0,
    theSaturation: 0.5,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
    animationToTrigger: "animate023()"
},
*/

{
    type: "webp",
    category: "character",
    name: "maven",
    texture: "src/media/texture/model/maven/full/front.webp",
    theId: "maven",
    sizeX: 100,
    theX: 540,
    theY: 175,
    rotationAmount: 0 + "deg",
    theLayer: 4,
    flipHorizontal: false,
    flipVertical: false,
    className: "characterStyle",
    theOpacity: 1.0,
    theBrightness: 1.0,
    theContrast: 1.3,
    theHue: 0,
    theSaturation: 0.5,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
},

// character - John
{
    type: "webp",
    category: "character",
    name: "john",
    texture: "src/media/texture/model/john/right.webp",
    theId: "john",
    sizeX: 121,
    theX: 310,
    theY: 170,
    flipHorizontal: false,
    flipVertical: false,
    className: "characterStyle",
    theLayer: 5,
    rotationAmount: 0 + "deg",

    /*
    theBrightness: 1.0,
    theContrast: 1.3,
    theHue: 0,
    theSaturation: 0.5,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "5px",
    theDropShadowY: "5px",
    theDropShadowBlurRadius: "15px",
    theDropShadowColor: "black",
    */
},

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_kitchen_001_actions.js

function scene_kitchen_001_actions()
{
    ge("bgVideo").play();
}

function turnLightOn(whichId, whichArray)
{
    let lightOn = false;
    ge(whichId).onclick = function()
    {
        //ge(whichId).style.opacity = 0.3;
        if (lightOn == false)
        {
            ge(whichId).style.filter = "brightness("+whichArray[0].nightSetting+")";

            lightOn = true;
        }
        else if (lightOn == true)
        {
            ge(whichId).style.filter = "brightness("+whichArray[0].daySetting+")";

            lightOn = false;
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_theater.js

let scene_theater = [
{
    // scene info
    scene: "scene_theater",
    sceneTitle: "Theater",
    description: "Entertainment at the theater",
    //theIdToMove: "ayan1",

    daySetting: 1.0,
    nightSetting: 0.3,

    // background texture
    type: "webp",
    category: "background",
    className: "theBackground2",
    name: "The background",
    texture: "src/media/texture/background/theater/movieTheater002.webp",
    theId: "theBgId",
    sizeX: 800,
    //theX: 0,
    //theY: 105,
    // cover: "cover" // cover  // contain
},

// character - ayan1
{
    type: "webp",
    category: "character",
    name: "ayan1",
    texture: "src/media/texture/model/ayan/standing/model_ayan_standing_right.webp",
    theId: "ayan1",
    sizeX: 20,
    theX: 373,
    theY: 245,
    flipHorizontal: false,
    flipVertical: false,
    className: "characterStyle",
    theLayer: 4,
    // rotationAmount: 90 + "deg",
    theBrightness: 1.2,
    theContrast: 1.5,
},

{
    type: "mp4",
    category: "prop",
    theUrl: "src/media/video/bg/ocean/beach_waves.mp4",
    sizeX: 220,
    theX: 290,
    theY: 110,
    theId: "tvMovies",
    className: "propStyle",
    theLayer: 3,
    //theBrightness: 0.4,
    //theContrast: 1.0,
},

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_theater_actions.js

function scene_theater_actions()
{
    if (ge('tvMovies'))
    {
        ge("tvMovies").play();
    }

    if (ge('ayan'))
    {
        alert('Ayan is here at the Theater');
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_tv_room_001.js

let scene_tv_room_001 = [
{
    // scene info
    scene: "scene_tv_room_001",
    sceneTitle: "TV",
    description: "Enjoy some TV",
    daySetting: 1.0,
    nightSetting: 0.4
},

{
    // theIdToMove: "ayan1",

    // background texture
    type: "webp",
    category: "background",
    className: "theBackground2",
    name: "The background",
    texture: "src/media/texture/background/apartment_002/001.webp",
    theId: "apartmentStudio", //theBgId
    theLayer: 1,
    sizeX: 800,
    theX: 0,
    theY: 0,
    rotationAmount: 0 + "deg",
    theContrast: 1.3,
    theBrightness: 1.0,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
    tileLevel: false,
    daySetting: 1.0,
    nightSetting: 0.3
},

{
    // background texture
    type: "mp4",
    category: "background",
    className: "theBackground2",
    name: "Beach Scene",
    texture: "src/media/texture/background/hotel/hotel_001.png",
    theUrl: "src/media/video/bg/ocean/beach_waves.mp4",
    theZindex: 0,
    theId: "bgVideo",
    sizeX: 1500,
    theX: -100,
    theY: 0,
},

// character - ayan1
{
    type: "webp",
    category: "character",
    name: "ayan",
    texture: "src/media/texture/model/ayan/standing/model_ayan_standing_right.webp",
    theId: "ay2",
    sizeX: 70,
    theX: 257,
    theY: 129,
    flipHorizontal: false,
    flipVertical: false,
    className: "characterStyle",
    theLayer: 10,
    rotationAmount: 0 + "deg",
    theBrightness: 1.0,
    theContrast: 1.0,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "5px",
    theDropShadowY: "5px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
},

// div container for hiding tv screen
{
    type: "div",
    category: "prop",
    name: "tv_container",
    //texture: "src/media/texture/prop/tv/tv1/prop_tv_001.webp",
    theId: "tv_container",
    theX: 330,
    theY: 105,
    sizeX: 225,
    className: "propStyle",
    //kind: 'contain',
    theLayer: 5,
    // theBrightness: 0.4,
    // theContrast: 1.0,
    rotationAmount: 0 + "deg",
},

// prop - prop_tv_001
{
    type: "webp",
    category: "prop",
    name: "prop_tv_001",
    texture: "src/media/texture/prop/tv/tv1/prop_tv_001.webp",
    theId: "prop_tv_001",
    theX: 330,
    theY: 105,
    sizeX: 225,
    className: "propStyle",
    theLayer: 5,
    // theBrightness: 0.4,
    // theContrast: 1.0,
    rotationAmount: 0 + "deg",
},

// prop - prop_tv_001
{
    type: "webp",
    category: "prop",
    name: "prop_tv_screen_dark",
    texture: "src/media/texture/prop/tv/tv1/prop_tv_screen_dark.webp",
    theId: "prop_tv_screen_dark",
    theX: 330,
    theY: 117,
    sizeX: 215,
    //className: "propStyle",
    theLayer: 2,
    // theBrightness: 0.4,
    // theContrast: 1.0,
    rotationAmount: 0 + "deg",
},

{
    type: "mp4",
    category: "prop",
    theUrl: "src/media/video/bg/ocean/beach_waves.mp4",
    theX: 332,
    theY: 117,
    sizeX: 215,
    theId: "tvMovies",
    className: "propStyle",
    theLayer: 3,
    // theBrightness: 0.4,
    // theContrast: 1.0,
},

{
    type: "webp",
    category: "prop",
    name: "prop_table_001",
    texture: "src/media/texture/prop/table/round/prop_table_001.webp",
    theId: "prop_table_001",
    theX: 414,
    theY: 372,
    sizeX: 200,
    className: "propStyle",
    theLayer: 3,
    theBrightness: 0.4,
    rotationAmount: 0 + "deg",
    theContrast: 1.0,
    theBrightness: 0.6,
    theHue: 0,
    theSaturation: 1.0,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
},

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_tv_room_001_actions

function scene_tv_room_001_actions()
{
    cl('g');
    ge("bgVideo").play();

    ge('prop_tv_001').addEventListener('click', function()
    {
        menuPlayMovie();
    });

    //comicBubbleTargetIdArrayOfObjects("ayan1", greetingMessage, 0);
}

// make height of the tv screen 30%
// this makes the gifs fit in the tv screen frame
function tvRoom001()
{
    if (ge("prop_tv_screen_dark"))
    {
        ge("prop_tv_screen_dark").style.height = "30%";
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_woods_002.js

let scene_woods_002 = [
{
    // scene info
    scene: "scene_woods_002",
    sceneTitle: "Woods 002",
    description: "Nice Trees",

    daySetting: 1.0,
    nightSetting: 0.3,

    // theIdToMove: "ayan1",

    // background texture
    type: "jpg",
    category: "background",
    className: "theBackground2",
    name: "Outdoors",
    texture: "src/media/texture/background/woods/winter/woods_001.webp",
    theId: "theBgId",
    sizeX: 850,
    theX: 0,
    theY: 0,
    tileLevel: false
},

// character - ayan1
{
    type: "webp",
    category: "character",
    name: "ayan1",
    texture: "src/media/texture/model/ayan/standing/model_ayan_standing_right.webp",
    theId: "ayan1",
    sizeX: 122,
    theX: 381,
    theY: 140,
    flipHorizontal: true,
    flipVertical: false,
    className: "characterStyle",
    theLayer: 4,
    /*rotationAmount: 90 + "deg",*/
    theBrightness: 1.0,
    theContrast: 1.3,
    theHue: 0,
    theSaturation: 0.5,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
},

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_woods_002_actions.js

function scene_woods_002_actions()
{
    if (ge('ayan'))
    {
        alert('Ayan is here in the Woods');
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scene_led_circuit_001.js

let scene_led_circuit_001 = [
{
    // scene info
    scene: "scene_led_circuit_001",
    sceneTitle: "Light Circuit 001",
    description: "Light Circuit 001 is a simple LED Circuit",
    //theIdToMove: "ayan1",

    daySetting: 1.0,
    nightSetting: 0.3,

    // background texture
    type: "webp",
    category: "background",
    className: "theBackground2",
    name: "The background",
    texture: "src/media/texture/background/electronics/electronics_lab_001.jpg",
    theId: "theBgId",
    sizeX: 800,
    //theX: 0,
    //theY: 105,
    // cover: "cover" // cover  // contain
},

// character - ayan1
{
    type: "webp",
    category: "character",
    name: "ayan1",
    texture: "src/media/texture/model/ayan/standing/model_ayan_standing_right.webp",
    theId: "ayan1",
    sizeX: 239,
    theX: -27,
    theY: 24,
    flipHorizontal: false,
    flipVertical: false,
    className: "characterStyle",
    theLayer: 5,
    // rotationAmount: 90 + "deg",
    theBrightness: 1.2,
    theContrast: 1.5,
},

{
    type: "png",
    category: "prop",
    name: "circuit_board",
    texture: "src/media/texture/prop/electronics/cardboard_box/cardboard_box.png",
    theId: "circuit_board",
    sizeX: 400,
    theX: 175,
    theY: 10,
    flipHorizontal: false,
    flipVertical: false,
    className: "propStyle",
    theLayer: 4,
    // rotationAmount: 90 + "deg",
    theBrightness: 1.2,
    theContrast: 1.5,
},

{
    type: "png",
    category: "prop",
    name: "circuit_board",
    texture: "src/media/texture/prop/electronics/rails/rails_paperclips_10.svg",
    theId: "rails",
    sizeX: 185,
    theX: 280,
    theY: 75,
    flipHorizontal: false,
    flipVertical: false,
    className: "propStyle",
    theLayer: 4,
    // rotationAmount: 90 + "deg",
    theBrightness: 1.2,
    theContrast: 1.5,
},

{
    type: "png",
    category: "prop",
    name: "led_green",
    texture: "src/media/texture/prop/electronics/led/led_green.svg",
    theId: "led_green",
    sizeX: 21,
    theX: 300,
    theY: 95,
    flipHorizontal: false,
    flipVertical: false,
    className: "propStyle",
    theLayer: 4,
    // rotationAmount: 90 + "deg",
    theBrightness: 1.2,
    theContrast: 1.5,
},

{
    type: "png",
    category: "prop",
    name: "led_green",
    texture: "src/media/texture/prop/electronics/resistor/resistor_100_ohm.svg",
    theId: "led_green",
    sizeX: 21,
    theX: 317,
    theY: 145,
    flipHorizontal: false,
    flipVertical: false,
    className: "propStyle",
    theLayer: 4,
    // rotationAmount: 90 + "deg",
    theBrightness: 1.2,
    theContrast: 1.5,
},

{
    type: "png",
    category: "prop",
    name: "batteries",
    texture: "src/media/texture/prop/electronics/batteries/two_aa_batteries.svg",
    theId: "two_aa_batteries",
    sizeX: 21,
    theX: 240,
    theY: 125,
    flipHorizontal: false,
    flipVertical: false,
    className: "propStyle",
    theLayer: 4,
    // rotationAmount: 90 + "deg",
    theBrightness: 1.2,
    theContrast: 1.5,
},

{
    type: "png",
    category: "prop",
    name: "wire-positive",
    texture: "src/media/texture/prop/electronics/wire/lead/wire_positive_red.svg",
    theId: "wire_positive_red",
    sizeX: 6,
    theX: 299,
    theY: 74,
    flipHorizontal: false,
    flipVertical: false,
    className: "propStyle",
    theLayer: 4,
    // rotationAmount: 90 + "deg",
    theBrightness: 1.2,
    theContrast: 1.5,
},

{
    type: "png",
    category: "prop",
    name: "wire-negative",
    texture: "src/media/texture/prop/electronics/wire/lead/wire_negative_green.svg",
    theId: "wire_negative_green",
    sizeX: 6,
    theX: 333,
    theY: 253,
    flipHorizontal: false,
    flipVertical: false,
    className: "propStyle",
    theLayer: 4,
    // rotationAmount: 90 + "deg",
    theBrightness: 1.2,
    theContrast: 1.5,
},

{
    type: "png",
    category: "prop",
    name: "wire-positive-curved",
    texture: "src/media/texture/prop/electronics/wire/battery/wire_positive_red_curved.svg",
    theId: "wire_positive_red_curved",
    sizeX: 50,
    theX: 246,
    theY: 73,
    flipHorizontal: false,
    flipVertical: false,
    className: "propStyle",
    theLayer: 4,
    // rotationAmount: 90 + "deg",
    theBrightness: 1.2,
    theContrast: 1.5,
},

{
    type: "png",
    category: "prop",
    name: "wire-negative-curved",
    texture: "src/media/texture/prop/electronics/wire/battery/wire_negative_green_curved.svg",
    theId: "wire_negative_green_curved",
    sizeX: 50,
    theX: 247,
    theY: 211,
    flipHorizontal: false,
    flipVertical: false,
    className: "propStyle",
    theLayer: 4,
    // rotationAmount: 90 + "deg",
    theBrightness: 1.2,
    theContrast: 1.5,
},

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// loadSounds.js

let sfx =
[
    {
        name: 'sfx_blip_001',
        soundFileOffline: 'src/media/audio/sfx/sfx_blip_001.mp4',
        soundFileOnline: 'https://collegeofscripting.weebly.com/uploads/6/4/4/8/64482293/sfx_blip_001.mp4'
    },

    {
        name: 'sfx_warp_001',
        soundFileOffline: 'src/media/audio/sfx/sfx_warp_001.mp4',
        soundFileOnline: 'https://collegeofscripting.weebly.com/uploads/6/4/4/8/64482293/sfx_warp_001.mp4'
    },

    {
        name: 'sfx_crystal_bell_001',
        soundFileOffline: 'src/media/audio/sfx/sfx_crystal_bell_001.mp4',
        soundFileOnline: 'https://64482293-555277121853380144.preview.editmysite.com/uploads/6/4/4/8/64482293/pop_sound.mp4'
    },

    {
        name: 'sfx_zap_001',
        soundFileOffline: 'src/media/audio/sfx/sfx_zap_001.mp4',
        soundFileOnline: 'https://collegeofscripting.weebly.com/uploads/6/4/4/8/64482293/blipdeep.mp3'
    }
];

function loadSounds(whichArray)
{
    for (let x = 0; x < whichArray.length; x++)
    {
        let theSound = ce('audio');

        if (online == false)
        {
            theSound.src = whichArray[x].soundFileOffline;
        }
        else
        {
            theSound.src = whichArray[x].soundFileOnline;
        }

        theSound.id = whichArray[x].name;
        theSound.loop = false;
        theSound.volume = 1.0;
        ba(theSound);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// playSound.js

function playSound(whichId, whichVolume)
{
    let audio = ge(whichId);

    if (audio)
    {
        audio.volume = whichVolume;
        audio.play();
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// sound.js

let audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playTone(frequency, duration, waveType, volume, detune, attackTime, releaseTime, panValue)
{
    let oscillator = audioCtx.createOscillator();
    // 'sine', 'square', 'sawtooth', 'triangle'
    oscillator.type = waveType;
    oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    oscillator.detune.setValueAtTime(detune, audioCtx.currentTime);

    let gainNode = audioCtx.createGain();
    let pannerNode = audioCtx.createStereoPanner();
    
    oscillator.connect(gainNode);
    gainNode.connect(pannerNode);
    pannerNode.connect(audioCtx.destination);

    // Convert milliseconds to seconds for the audio context
    let durationInSeconds = duration / 1000;

    // THE ENVELOPE (Attack, Sustain, Release)

    // Initialize volume at 0
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);

    // Attack: Ramp up to the target volume
    gainNode.gain.linearRampToValueAtTime(volume, audioCtx.currentTime + attackTime);

    // Sustain: Hold the target volume until it is time to release
    gainNode.gain.setValueAtTime(volume, audioCtx.currentTime + durationInSeconds - releaseTime);

    // Release: Ramp the volume back down to 0
    gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + durationInSeconds);

    // Set stereo panning
    pannerNode.pan.setValueAtTime(panValue, audioCtx.currentTime);

    // Start and stop the oscillator
    oscillator.start(audioCtx.currentTime);
    oscillator.stop(audioCtx.currentTime + durationInSeconds);
}

// 'sine', 'square', 'sawtooth', 'triangle'

function hoverSound()
{
    playTone(
        300,     // frequency
        100,     // duration
        'triangle',  // waveType
        0.01,      // volume
        0,       // detune
        0.03,      // attackTime
        0.03,      // releaseTime
        0.0      // panValue -0.5 is left
    );
}

function clickSound()
{
    playTone(
        400,     // frequency
        100,     // duration
        'sine',  // waveType
        0.01,      // volume
        0,       // detune
        0.1,      // attackTime
        0.1,      // releaseTime
        0.0      // panValue -0.5 is left
    );
}

function clickSound2()
{
    playTone(
        245,     // frequency
        500,     // duration
        'square',  // waveType
        0.01,      // volume
        0,       // detune
        0.1,      // attackTime
        0.1,      // releaseTime
        0.0      // panValue -0.5 is left
    );
}

function slideSound()
{
    playTone(
        300,     // frequency
        500,     // duration
        'triangle',  // waveType
        0.2,      // volume
        500,       // detune
        0.2,      // attackTime
        0.3,      // releaseTime
        -0.5      // panValue -0.5 is left
    );
}

function slideSound2()
{
    playTone(
        400,     // frequency
        500,     // duration
        'triangle',  // waveType
        0.2,      // volume
        500,       // detune
        0.2,      // attackTime
        0.3,      // releaseTime
        -0.5      // panValue -0.5 is left
    );
}

function collisionSound1()
{
    playTone(
        600,     // frequency
        300,     // duration
        'sine',  // waveType
        0.2,      // volume
        0,       // detune
        0.1,      // attackTime
        0.3,      // releaseTime
        0.0      // panValue -0.5 is left
    );
}

function healingSound1()
{
    playTone(
        800,     // frequency
        100,     // duration
        'sine',  // waveType
        0.03,      // volume
        0,       // detune
        0.1,      // attackTime
        0.1,      // releaseTime
        0.0      // panValue -0.5 is left
    );
}

function inputSound()
{
    playTone(
        400,     // frequency
        100,     // duration
        'sine',  // waveType
        0.002,      // volume
        0,       // detune
        0.05,      // attackTime
        0.1,      // releaseTime
        0.0      // panValue -0.5 is left
    );
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// soundPlayVoices.js

let whichNumberSound = 0;

let soundPlayVoicesTimer;

function soundPlayVoices(whichArray, speed)
{
    soundPlayVoicesTimer = setInterval(function()
    {
        if (whichNumberSound == whichArray.length)
        {
            clearInterval(soundPlayVoicesTimer);

            //whichNumberSound = -1;

            whichNumberSound = 0;
        }
        else
        {
            playSound(whichArray[whichNumberSound].name, 0.5);

            whichNumberSound += 1;
        }
    }, speed);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// voiceArray.js

let voiceArray = [

];// comicBubbleTargetIdArrayOfObjects.js

//comicBubbleTargetIdArrayOfObjects("ayan1", greetings);
function comicBubbleTargetIdArrayOfObjects(whichId, whichArray, whichIndex)
{
    if (document.getElementsByClassName("comicBubble"))
    {
        eraseByClass('comicBubble');
    }

    let whichWords = 0;

    // or choose to place comic above the idToMove element
    // whichId = idToMove;

    let playerTalkingLocationX = ge(whichId).getBoundingClientRect().x;

    let playerTalkingLocationY = ge(whichId).getBoundingClientRect().y;  // style.top

    let theX = playerTalkingLocationX - 45;
    let theY = playerTalkingLocationY - 20;

    //-//

    let theBubble = ce("div");
    theBubble.id = "theBubble";
    theBubble.style.position = "absolute";
    theBubble.style.left = theX + "px";  // offSetX 
    theBubble.style.top = theY + "px";  // offSetY
    theBubble.className = "comicBubble";
    theBubble.onclick = function()
    {
        eraseByClass("comicBubble");
    };
    theBubble.style.zIndex = 30000;
    theBubble.textContent = whichArray[whichIndex].words;
    ba(theBubble);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// dialog_greetings_001.js

let theDialog = [
    "greetings",
    "salutations"
];

let greetings = [
{
    name: "Howdy",
    words: "Howdy bro"
},

{
    name: "Hi",
    words: "Hi and howdy"
},

{
    name: "Ask for a Ride",
    words: "Say, do you think you can give me a ride to the beach later?"
},

{
    name: "Howdy",
    words: "Howdy bro"
},

{
    name: "Hi",
    words: "Hi"
},

{
    name: "Yo",
    words: "Yo"
}
];

let salutations = [
{
    name: "Have fun",
    words: "Have fun bro"
},

{
    name: "Talk to you",
    words: "Talk you later gator"
},

{
    name: "I will call you",
    words: "I will call you later when I get home"
},

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// gym_room_001_dialog.js

let gym_room_001_dialog = [
    {
        words: "What a nice day",
    },

    {
        words: "Such nice scenery here <br> and very peaceful",
    },

    {
        words: "I like it here<br>because it<br>is always nice"
    }
]

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// backgrounds.js

let theNumber = 1200;

let backgrounds = [
{
    name: "background001",
    texture: "src/media/texture/background/theater/movieTheater.webp",
    theId: "background001",
    sizeX: "250",
    posX: "20", 
    posY: "20",
    type: "jpg",
    category: "background",
    realName: "background001",
    theLayer: 5,
    theOpacity: 1,
    flipHorizontal: false,
    flipVertical: false,
    className: "characterStyle",
    rotationAmount: 0 + "deg",
    theBrightness: 1.0,
    theContrast: 1.3,
    theHue: 0,
    theSaturation: 0.5,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
},

{
    name: "background002",
    texture: "src/media/texture/background/theater/movieTheater002.webp",
    theId: "background002",
    sizeX: "250",
    posX: "20", 
    posY: "20",
    type: "jpg",
    category: "background",
    realName: "background002",
    theLayer: 5,
    theOpacity: 1,
    flipHorizontal: false,
    flipVertical: false,
    className: "characterStyle",
    rotationAmount: 0 + "deg",
    theBrightness: 1.0,
    theContrast: 1.3,
    theHue: 0,
    theSaturation: 0.5,
    theBlur: 0,
    theInvert: 0,
    theGrayscale: 0,
    theSepia: 0,
    theDropShadowX: "10px",
    theDropShadowY: "10px",
    theDropShadowBlurRadius: "10px",
    theDropShadowColor: "black",
},

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// changeTextureBackAndForth.js

let changeFlag = false;

let defaultTextureSetting = 0;

function changeTextureBackAndForth(whichArray, whichId)
{
    if (changeFlag == false)
    {
        ge(whichId).style.width = whichArray[0].sizeX;

        ge(whichId).style.left = whichArray[0].theX + ge(whichId).getBoundingClientRect().x + "px";

        ge(whichId).src = whichArray[0].url;

        changeFlag = true;
    }
    else
    {
        ge(whichId).style.width = whichArray[1].sizeX;

        ge(whichId).style.left = whichArray[1].theX + ge(whichId).getBoundingClientRect().x + "px";

        ge(whichId).src = whichArray[1].url;

        changeFlag = false;
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// characters.js

// CHARACTER
//ayan_clothes_blue
let ayan1 = [
"src/media/texture/model/ayan/standing/model_ayan_standing_right.webp",

"src/media/texture/model/ayan/standing/model_ayan_standing_front.webp",

"src/media/texture/model/ayan/standing/model_ayan_standing_back.webp",
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// characters_Arrray_Of_Objects.js

let mavenTextures = [
    {
        name: "src/src/media/texture/model/maven/full/front.webp",
        theX: 300,
        theY: 250,
        sizeX: 150
    },

    {
        name: "src/src/media/texture/model/maven/full/right.webp",
        theX: 300,
        theY: 250,
        sizeX: 150
    },

];

let ayanTextures = [
    {
        name: "src/src/media/texture/model/ayan/standing/model_ayan_standing_front.webp",
        theX: 300,
        theY: 275,
        sizeX: 150
    },

    {
        name: "src/src/media/texture/model/ayan/standing/model_ayan_standing_back.webp",
        theX: 300,
        theY: 250,
        sizeX: 150
    },

    {
        name: "src/src/media/texture/model/ayan/standing/model_ayan_standing_right.webp",
        theX: 300,
        theY: 250,
        sizeX: 150
    },
];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// gifs_land.js

let gifsLand = [
    {
        name: 'waves_001',
        textureOffline: "src/media/texture/gif/waves_001.gif",
    },

    {
        name: 'prism_001',
        textureOffline: "src/media/texture/gif/prism_001.gif"
    },

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// makeTiles.js

// make Tiles by specifying the amount of rows and columns for a Background
function makeTiles(theTexture, rows, columns, xPos, yPos, sizeX, sizeY)
{
    // rows
    for (let j = 0; j < rows; j++)
    {
        // correct x position by subtracting the sizeX
        xPos -= sizeX;

        // columns
        for (let x = 0; x < columns; x++)
        {
            // add the sizeX to xPos
            xPos = xPos + sizeX;

            let makeTile = ce("img");
            makeTile.src = theTexture;
            makeTile.style.position = "absolute";
            makeTile.style.left = xPos + 'px';
            makeTile.style.top = yPos + 'px';
            makeTile.style.width = sizeX + 'px';
            makeTile.style.height = sizeY + 'px';
            makeTile.style.color = "rgb(255, 255, 255)";
            makeTile.style.zIndex = "1";
            makeTile.style.fontFamily = "tahoma";
            makeTile.style.fontWeight = "bold";
            makeTile.style.fontSize = "25px";
            makeTile.style.textAlign = "center";
            makeTile.style.background = "rgb(0, 0, 0)";

            makeTile.style.color = 'rgb(255, 255, 255)';

            ba(makeTile);
        }
        yPos += sizeY;
        xPos += sizeX;
        xPos -= xPos;
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// pageForward.js

let whichNumber = 0;

function pageForward(whichArray, whichId)
{
    if (whichNumber < whichArray.length)
    {
        let theImage = ge(whichId);

        theImage.src = whichArray[whichNumber].textureOffline;

        whichNumber += 1;
    }
    if (whichNumber == whichArray.length) // - 1)
    {
        whichNumber = 0;
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// setFilters.js

function setFilters(whichId)
{
    let theDeg = 'deg';
    let thePx = 'px';

    let dropShadowOpacity = ge("dropShadowOpacityInput").value;
    let dropShadowColor = 'rgba(0, 0, 0, ' + dropShadowOpacity + ')';

    let contrast = ge("contrastInput").value;
    let brightness = ge("brightnessInput").value;
    let hue = ge("hueInput").value;
    let saturation = ge("saturationInput").value;
    let grayScale = ge("grayScaleInput").value;
    let blur = ge("blurInput").value;
    let invert = ge("invertInput").value;
    let sepia = ge("sepiaInput").value;

    let dropShadowX = ge("dropShadowXSlider").value;
    let dropShadowY = ge("dropShadowYSlider").value;
    let dropShadowBlurRadius = ge("dropShadowBlurRadiusSlider").value;

    let theFilters = "contrast(" + contrast + ") " + "brightness(" + brightness + ") " + "saturate(" + saturation + ") " + 
    "grayscale(" + grayScale + ") " + 
    "hue-rotate(" + hue + "" + theDeg + ") " + "invert(" + invert + ") " + 
    "blur(" + blur + "" + thePx + ") " + 
    "sepia(" + sepia + ") " + 
    "drop-shadow(" + dropShadowX + "" + thePx + " " + 
    dropShadowY + "" + thePx + " " + 
    dropShadowBlurRadius + "" + thePx + " " + 
    dropShadowColor + ")";

    // apply the filters to the element
    ge(whichId).style.filter = theFilters;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// textureTimerRepeat.js

let textureTimerRepeatTimer;

// changes the gif screen texture
function textureTimerRepeat(whichArray, whichId, speed)
{
    clearInterval(textureTimerRepeatTimer);

    // layer adjustment for screen gifs or screen movies
    if (ge("tvMovies") && ge("prop_tv_screen_dark"))
    {
        ge("tvMovies").style.visibility = "hidden";

        ge("prop_tv_screen_dark").style.visibility = "visible";

        // ge("prop_tv_screen_dark").style.zIndex = ge("tvMovies").style.zIndex + 2;

        //alert(ge("tvMovies").style.zIndex);

        //ge("tvMovies").style.zIndex = ge("prop_tv_screen_dark").style.zIndex + 1;
    }

    textureTimerRepeatTimer = setInterval(function()
    {
        if (whichNumber == whichArray.length) // - 1)
        {
            // clearInterval(textureTimerRepeatTimer);

            whichNumber = - 1;
        }
        else
        {
            pageForward(whichArray, whichId);
        }
    }, speed);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// zIndexDown.js

function zIndexDown(whichId)
{
    // get current layer
    let current = ge(whichId).style.zIndex;

    current = parseInt(current);

    // add one to current layer
    current -= 1;

    // set the new value
    ge(whichId).style.zIndex = current;

    ge("layerTextBox").value = current;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// zIndexUp.js

function zIndexUp(whichId)
{
    // get current layer
    let current = ge(whichId).style.zIndex;

    current = parseInt(current);

    // add one to current layer
    current += 1;

    // set the new value
    ge(whichId).style.zIndex = current;

    //ge("layerTextBox").value = current;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// maven.js

let maven =
[
    {
        name: "src/media/texture/model/maven/full/front.webp",
        sizeX: 353,
        theX: 522,
        theY: 200, 
    },

    {
        name: "src/media/texture/model/maven/full/right.webp",
        sizeX: 125,
        theX: 580,
        theY: 180,
    }

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// border.js

function border(whichChoice)
{
    let theObjects = document.getElementsByTagName("img");

    if (whichChoice == "show")
    {
        for (let x = 0; x < theObjects.length; x++)
        {
            theObjects[x].style.borderStyle = "solid";

            theObjects[x].style.borderWidth = 2 + "px";

            theObjects[x].style.borderColor = "rgb(255, 255, 255)";
        }
    }

    if (whichChoice == "hide")
    {
        for (let x = 0; x < theObjects.length; x++)
        {
            theObjects[x].style.borderStyle = "none";

            theObjects[x].style.borderWidth = 0 + "px";

            theObjects[x].style.borderColor = "rgb(255, 255, 255)";
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// getFileName.js

function getFileName()
{
    let theFileName = ge("theInput").value;

    // ge("theFileNameOutput").textContent = theFileName;

    // start at the 13th position, thus excluding the C:\fakepath\
    let theConvertedFileNameOutput = theFileName.substring(12);

    //ge("theConvertedFileNameOutput").textContent = theConvertedFileNameOutput;

    return theConvertedFileNameOutput;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// getImageInfo.js

function getImageInfo()
{
    let theImages = document.images;

    let theResult = "";

    for (let x = 0; x < theImages.length; x++ )
    {
        theResult += "{"
        theResult += "\n\n";
        theResult += "texture:" + theImages[x].src + ",";
        theResult += "\n\n";
        theResult += "sizeX: " + theImages[x].style.width + ",";
        theResult += "\n";
        theResult += "theX: " + theImages[x].style.left + ",";
        theResult += "\n";
        theResult += "theY: " + theImages[x].style.top + ",";
        theResult += "\n\n";
        theResult += "theLayer: " + theImages[x].style.zIndex;
        theResult += "\n\n";
        theResult += "},";
        theResult += "\n\n";
        //cl(theImages[x].src);
    }

    theResult += "];";

    //cl(theResult);

    ge("data").value = theResult;
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

javascript:(
/*
// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// sizeGet.js
*/
function()
{
    let theImages = document.images;

    function ourFunction()
    {
        let theResult = "";

        for (let x = 0; x < theImages.length; x++ )
        {
            theResult += "texture:" + theImages[x].src;
            theResult += "\n\n";
            theResult += theImages[x].style.top;
            theResult += "\n\n";
            //cl(theImages[x].src);
        }
        // cl(theResult);
    }

    ourFunction();

}());

// hideBorders.js

function hideBorders()
{
    let theObjects = document.getElementsByTagName("img");

    for (let x = 0; x < theObjects.length; x++)
    {
        theObjects[x].style.borderStyle = "none";
        theObjects[x].style.borderWidth = 0 + "px";
        theObjects[x].style.borderColor = "rgb(255, 255, 255)";
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// interfaceShowHide.js

function interfaceShowHide()
{
    // add escape key listener
    window.addEventListener('keydown', function (event)
    {
        // check if escape was pressed
        if (event.key === 'Escape')
        {
            // manually flip the flag without using "!"
            if (interfaceHidden === false)
            {
                interfaceHidden = true;
            }
            else
            {
                interfaceHidden = false;
            }

            let items = document.querySelectorAll('.interface');

            // loop through the interface elements
            for (let i = 0; i < items.length; i++)
            {
                if (interfaceHidden === true)
                {
                    // hide element
                    items[i].style.display = 'none';
                }
                else
                {
                    // show element
                    items[i].style.display = 'block';
                }
            }
        }
    });
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// makeButtonsForEachCharacter.js

function solid(whichId)
{
    ge(whichId).style.opacity = 1.0;
}

function seeThrough(whichId)
{
    ge(whichId).style.opacity = 0.4;
}

function makeButtonsForEachCharacter()
{
    let theCharacters2 = document.getElementsByTagName("img");

    let mainDiv = ce("div");
    mainDiv.id = "buttonsForEachCharacterId";
    mainDiv.style.position = "fixed";
    mainDiv.style.left = 30 + "px";
    mainDiv.style.top = 100 + "px";
    mainDiv.style.width = 500 + "px";
    mainDiv.style.height = 300 + "px";
    mainDiv.style.overflowY = "scroll";
    mainDiv.style.backgroundColor = 'rgba(30, 30, 30, 0.9)';
    mainDiv.style.zIndex = 20000;
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    let theCloseX = ce("button");
    theCloseX.textContent = "X";
    theCloseX.className = "ourButton";
    theCloseX.onclick = function()
    {
        ge("buttonsForEachCharacterId").remove();
    };
    mainDiv.append(theCloseX);

    //-//

    for (let x = 0; x < theCharacters2.length; x++)
    {
        //let fields = theCharacters[x].src.slice(/[ourFolder]/);

        let theButton = ce("button");
        theButton.className = "ourButton";
        theButton.textContent = theCharacters2[x].getAttribute('id');
        theButton.onmouseover = function()
        {
            hoverSound();
        };
        theButton.onclick = function()
        {
            clickSound();

            //alert(theCharacters[x].getAttribute( 'id' )); //.src

            idToMove = theCharacters2[x].getAttribute('id');

            menuOptions(theCharacters2[x].getAttribute('id'));

            menuAnimationsArrayOfObjectsHere(animationsArrayOfObjects, "animation");
        };
        mainDiv.append(theButton);
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// makeElementDraggable.js

// makeElementDraggable.js

function createMouseDownHandler(element, state)
{
    return function(e)
    {
        if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT')
        {
            return;
        }

        e.preventDefault();

        state.startX = e.clientX;
        state.startY = e.clientY;

        function mouseMoveHandler(e)
        {
            if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT')
            {
                return;
            }

            e.preventDefault();

            let deltaX = state.startX - e.clientX;
            let deltaY = state.startY - e.clientY;

            state.startX = e.clientX;
            state.startY = e.clientY;

            let newTop = element.offsetTop - deltaY;
            let newLeft = element.offsetLeft - deltaX;

            element.style.top = newTop + "px";
            element.style.left = newLeft + "px";
        }

        function mouseUpHandler()
        {
            document.removeEventListener('mousemove', mouseMoveHandler);
            document.removeEventListener('mouseup', mouseUpHandler);
        }

        document.addEventListener('mousemove', mouseMoveHandler);
        document.addEventListener('mouseup', mouseUpHandler);
    };
}

function makeElementDraggable(element)
{
    let state = { startX: 0, startY: 0 };

    element.addEventListener('mousedown', createMouseDownHandler(element, state));
}

//--//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian

/*
// creating event handler for mouse down
function createMouseDownHandler(element, state)
{
    return function(e)
    {
        // ignore mouse down events on textarea or input elements
        if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT')
        {
            return;
        }

        e.preventDefault();

        state.startX = e.clientX;
        state.startY = e.clientY;

        document.onmousemove = createMouseMoveHandler(element, state);

        document.onmouseup = createMouseUpHandler();
    };
}

// creating event handler for mouse move
function createMouseMoveHandler(element, state)
{
    return function(e)
    {
        // ignore mouse move events on textarea or input elements
        if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT')
        {
            return;
        }

        e.preventDefault();

        let deltaX = state.startX - e.clientX;
        let deltaY = state.startY - e.clientY;

        state.startX = e.clientX;
        state.startY = e.clientY;

        let newTop = element.offsetTop - deltaY;
        let newLeft = element.offsetLeft - deltaX;

        element.style.top = newTop + "px";
        element.style.left = newLeft + "px";
    };
}

// creating event handler for mouse up
function createMouseUpHandler()
{
    return function()
    {
        document.onmousemove = null;
        document.onmouseup = null;
    };
}

// make an element draggable
function makeElementDraggable(element)
{
    let state = { startX: 0, startY: 0 };

    element.onmousedown = createMouseDownHandler(element, state);
}
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// onresizeDetectBrowserZoomFeature.js

// detect when the person uses browser zoom feature

/*
function whenWindowIsResized()
{
    window.onresize = function()
    {
        // cl(Math.round(window.devicePixelRatio * 100));

        let theZoomLevel = Math.round(window.devicePixelRatio * 100);

        if (theZoomLevel > 150)
        {
            ge("menuMenusId").style.visibility = "hidden";

            ge("menuDropDownScenes").style.visibility = "hidden";

            //ge("theDescription").style.visibility = "hidden";

            if (ge("mousePositionShowId"))
            {
                ge("mousePositionShowId").style.visibility = "hidden";
            }
        }
        else if (theZoomLevel <= 150)
        {
            ge("menuMenusId").style.visibility = "visible";

            ge("menuDropDownScenes").style.visibility = "visible";

            //ge("theDescription").style.visibility = "visible";

            if (ge("mousePositionShowId"))
            {
                ge("mousePositionShowId").style.visibility = "visible";
            }
        }
    };
}
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// removeOne.js

function removeOne(whichId)
{
    ge(whichId).remove();

    /*
    let confirmation = confirm("Remove Character? OK to Remove");

    if (confirmation)
    {
        ge(whichId).remove();
    }
    */
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// scriptEditor.js

function evaluateJS()
{
    // Grab the element
    let codeElement = ge("theCode");

    // Grab the text. (Use .value if it's a <textarea>. Use .innerText if it's a <div>)
    let rawCode = codeElement.value !== undefined ? codeElement.value : codeElement.innerText;

    try
    {
        // Wrap the script in our safe sandbox and execute it
        let result = new Function(rawCode)();

        // Optional: If the script returns something, log it so you know it worked!
        if (result !== undefined)
        {
            console.log("Comic Script Executed Successfully. Result: ", result);
        }
        else
        {
            console.log("Comic Script Executed Successfully.");
        }
    } 
    catch (error)
    {
        // Catch any typos the user makes in their comic script
        console.error("Comic Script Error: ", error.message);
        
        // Optional: Alert the user so they know their script failed
        // alert("Warning: Your comic script has an error -> " + error.message);
    }
}

function makeScriptEditor()
{
    let mainDiv = ce("div");
    mainDiv.id = "mainDivId";
    mainDiv.style.position = 'absolute';
    mainDiv.style.left = 300 + 'px';
    mainDiv.style.top = 0 + 'px';
    mainDiv.style.zIndex = 2000;
    ba(mainDiv);

    //-//

    let closeButton = ce("button");
    closeButton.textContent = "X";
    closeButton.onclick = function()
    {
        ge("mainDivId").remove();
    };
    mainDiv.append(closeButton);

    //-//

    let runButton = ce("button");
    runButton.textContent = "Run"
    runButton.title = "Activate"
    runButton.onclick = function()
    {
        evaluateJS();
    };
    mainDiv.append(runButton);

    //-//

    let subDiv = ce("textarea");
    subDiv.id = "theCode";
    subDiv.contentEditable = true;
    subDiv.className = "theTextAreaStyle";
    subDiv.style.width = '400px';
    subDiv.style.height = '100px';
    subDiv.style.padding = '20px';
    subDiv.style.resize = 'both';
    mainDiv.append(subDiv);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// showBorders.js

function showBorders()
{
    let theObjects = document.getElementsByTagName("img");

    for (let x = 0; x < theObjects.length; x++)
    {
        theObjects[x].style.borderStyle = "solid";
        theObjects[x].style.borderWidth = 2 + "px";
        theObjects[x].style.borderColor = "rgb(255, 255, 255)";
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// eraseAll.js

function eraseAll()
{
    // images

    // get the list of images
    let images = document.querySelectorAll('img');

    // loop through them by index
    for (let i = 0; i < images.length; i++)
    {
        let img = images[i];

        // if the id is NOT 'zoomIcon', remove it
        if (img.id !== 'zoomIcon')
        {
            img.remove(img);
        }

        if (ge("theBgId"))
        {
            ge("theBgId").remove();
        }

        if (ge("tvMovies"))
        {
            ge("tvMovies").remove();
        }
    }

    //-//

    // videos

    // get the list of videos
    let videos = document.querySelectorAll('video');

    // loop through them by index
    for (let i = 0; i < videos.length; i++)
    {
        let vid = videos[i];

        // if the id is NOT 'zoomIcon', remove it
        if (vid.id !== 'vidIcon')
        {
            vid.remove(vid);
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// eraseByClass.js

function eraseByClass(whichClass)
{
    let theFound = document.querySelectorAll("." + whichClass);

    for (let x = 0; x < theFound.length; x++)
    {
        theFound[x].remove();
    }
}

/*
// examples:
eraseByClass("characterStyle");
eraseByClass("propStyle");
eraseByClass("menuStyle");
eraseByClass("theBackground");
eraseByClass("theBackground2");
eraseByClass("comicBubble");
eraseByClass("backgroundTiles");
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// backgroundGif.js

function backgroundGif()
{
    let theImage = ce('img');
    theImage.src = bgGifs[1].theUrl;
    theImage.style.position = 'absolute';
    theImage.style.left = 300 + 'px';
    theImage.style.top = 0 + 'px';
    theImage.style.width = 400 + 'px';
    ba(theImage);

    makeElementDraggable(theImage);
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// backgroundMovieCreate.js

// full screen version
function backgroundMovieCreate(whichArray, whichItem)
{
    if (ge('videoMainDiv'))
    {
        ge('videoMainDiv').remove();
    }

    let mainDiv = ce('div');
    mainDiv.id = 'videoMainDiv';
    mainDiv.style.position = 'absolute';
    mainDiv.style.left = 0 + 'px';
    mainDiv.style.top = 0 + 'px';
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    let videoElement = ce('video');
    videoElement.id = 'theVideo';
    videoElement.setAttribute('height', '100%');
    videoElement.setAttribute('loop', true);
    videoElement.setAttribute('autoplay', true);
    //videoElement.setAttribute('muted', true);
    videoElement.muted = true;
    mainDiv.append(videoElement);

    //-//

    let sourceElement = ce('source');
    sourceElement.setAttribute('src', whichArray[whichItem].theUrl);
    sourceElement.setAttribute('type', 'video/mp4');
    videoElement.append(sourceElement);

    // load video 
    // videoElement.load();
}

/*
function backgroundMovieCreate(whichArray, whichItem)
{
    
    // if the background already exists remove it
    if (document.getElementsByClassName("theBackground2"))
    {
        eraseByClass("theBackground2");
        eraseByClass("backgroundMoviesStyle");
    }
    

    // new div element for background
    let mainDiv = ce("div");
    mainDiv.className = "theBackground2";
    mainDiv.id = "theBackgroundMovieHere";
    mainDiv.style.zIndex = 0;
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    // the video
    let videoElement = ce('video');
    videoElement.height = "100%";
    videoElement.loop = true;
    videoElement.id = 'theVideo';
    // videoElement.className = "theBackground2";
    videoElement.autoplay = true;
    videoElement.muted = true;
    mainDiv.append(videoElement);

    //-//

    // source element for the video
    let sourceElement = ce('source');
    sourceElement.src = whichArray[whichItem].theUrl;
    sourceElement.type = "video/mp4";
    videoElement.append(sourceElement);
}
*/

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// backgroundMovieCreateSize.js

function backgroundMovieCreateSize(whichArray, whichItem)
{
    if (ge('videoMainDiv'))
    {
        ge('videoMainDiv').remove();
    }

    let mainDiv = ce('div');
    mainDiv.id = 'videoMainDiv';
    mainDiv.style.position = 'absolute';
    mainDiv.style.left = whichArray[whichItem].theX + "px";
    mainDiv.style.top = whichArray[whichItem].theY + "px";
    mainDiv.style.width = whichArray[whichItem].sizeX + 'px';
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    let videoElement = ce('video');
    videoElement.id = 'theVideo';
    videoElement.setAttribute('height', whichArray[whichItem].sizeX + 'px');
    videoElement.setAttribute('loop', true);
    videoElement.setAttribute('autoplay', true);
    //videoElement.setAttribute('muted', true);
    videoElement.muted = true;
    mainDiv.append(videoElement);

    //-//

    let sourceElement = ce('source');
    sourceElement.setAttribute('src', whichArray[whichItem].theUrl);
    sourceElement.setAttribute('type', 'video/mp4');
    videoElement.append(sourceElement);

    // load video 
    // videoElement.load();
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// movies.js

let movies = [
{
    name: "Rainy Street with Benches",
    theId: "rainy_street_with_benches",
    theUrl: "src/media/video/bg/rain/night/rainy_street_with_benches.mp4",
    sizeX: 300,
    theX: 100,
    theY: 100,
    theLayer: 2,
    rotationAmount: 0 + "deg",
},

{
    name: "Trees Blowing in the Wind",
    theId: "trees_wind",
    theUrl: "src/media/video/bg/trees/trees_blowing_in_the_wind.mp4",
    sizeX: 300,
    theX: 100,
    theY: 100,
    theLayer: 2,
    rotationAmount: 0 + "deg",
},

{
    name: "Beach",
    theId: "beach_001",
    theUrl: "src/media/video/bg/ocean/beach_waves.mp4",
    sizeX: 300,
    theX: 100,
    theY: 100,
    theLayer: 2,
    rotationAmount: 0 + "deg",
},

];

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// movieStart.js

function movieStart(whichId)
{
    /*
    // layer adjustment for screen gifs or screen movies
    if (ge("prop_tv_screen_dark"))
    {
        ge("prop_tv_screen_dark").style.zIndex = 3;

        ge("tvMovies").style.zIndex = 4;
    }
    */

    //let theVideo = ge(whichId);
    //theVideo.play();
    // ge("tvMovies").play();

    ge(whichId).play();
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// movieStop.js

function movieStop(whichId)
{
    // let theVideo = ge(whichId);
    // theVideo.play();
    // ge("tvMovies").pause();

    ge(whichId).pause();
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// videoCreateWebm.js

function videoCreateWebm(whichVideo, whichNumber, whichId, theX, theY, sizeX, theZindex, whichClass)
{
    whichVideo = "src/media/video/" + whichVideo;

    let mainDiv = ce("div");
    ba(mainDiv);

    makeElementDraggable(mainDiv);

    //-//

    let theVideo = ce("video");
    theVideo.setAttribute("loop", true);
    theVideo.id = whichId;
    mainDiv.append(theVideo);

    //-//

    let theSource = ce("source");
    theSource.src = whichVideo;
    theSource.setAttribute("type", "video/mp4");

    theVideo.style.position = "absolute";
    theVideo.style.left = theX + "px";
    theVideo.style.top = theY + "px";
    theVideo.style.width = sizeX + "px";
    theVideo.style.zIndex = 200000;
    theVideo.append(theSource);

    //-//

    ge(whichId).oncontextmenu = function()
    {
        menuOptions(whichId);
    };
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// whenLoaded.js

function whenLoaded()
{
    runAnimations();

    // camera setting
    cameraFlag = 'stay';

    // lists all menus
    menuMenus();

    bottomMenu();

    menuQuickPrefs();

    menuScenesVertical();

    makeZoomIcon();

    mousePositionShow();

    menuMain();

    // prevent right click contextmenu
    rightClickOff();

    // game engine controls

    // add event listener for keydown
    window.addEventListener("keydown", theControls, false);

    // add event listener for keyup
    window.addEventListener("keyup", theControls, false);

    // load scene, with props and characters
    scene(scene_tv_room_001);
    scene_tv_room_001_actions();

    loadSounds(sfx);

    // add event listener for left mouse click and activate mousePos function
    window.addEventListener("click", mousePos, false);

    //-//

    // add event listener for escape button to show or hide interface
    interfaceShowHide();
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// zoom.js

function zoom(whichScale)
{
    let theObjects = document.getElementsByTagName("img");

    for (let x = 0; x < theObjects.length; x++)
    {
        // cl(theObjects[x].width);

        // if not theBgId
        if (theObjects[x].id != "theBgId" && theObjects[x].id != "zoomIcon")
        {
            theObjects[x].style.width = (whichScale * 100) + "px";

            //theObjects[x].style.top = theObjects[x].y - 1500;
        }
        else if(theObjects[x].id == "theBgId")
        {
            //if theBgId
            theObjects[x].style.width = theObjects[x].width + (whichScale * 100) + "px";
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

// zoomTranslateDown.js

function zoomTranslateDown(whichScale)
{
    let theObjects = document.getElementsByTagName("img");

    for (let x = 0; x < theObjects.length; x++)
    {
        // cl(theObjects[x].width);

        // if not theBgId
        if (theObjects[x].id != "theBgId")
        {
            theObjects[x].style.width = (whichScale * 100) + "px";

            theObjects[x].style.top = theObjects[x].y - 1500;
        }
        else if(theObjects[x].id == "theBgId")
        {
            //if theBgId
            //theObjects[x].style.width = theObjects[x].width + (whichScale * 100) + "px";
        }
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

