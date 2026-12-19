// setMenuOptionsValues.js

function setMenuOptionsValues(whichArray, x)
{
    let item = whichArray[x];

    let theLayer = 5;
    if (item.theLayer !== undefined)
    {
        theLayer = item.theLayer;
    }

    let sizeX = 150;
    if (item.sizeX !== undefined)
    {
        sizeX = item.sizeX;
    }

    let rotationAmount = '0';
    if (item.rotationAmount !== undefined)
    {
        rotationAmount = item.rotationAmount.toString().replace('deg', '');
    }

    let posX = 0;
    if (item.posX !== undefined)
    {
        posX = item.posX;
    }

    let posY = 20;
    if (item.posY !== undefined)
    {
        posY = item.posY;
    }

    let theOpacity = 1;
    if (item.theOpacity !== undefined)
    {
        theOpacity = item.theOpacity;
    }

    let theContrast = 1;
    if (item.theContrast !== undefined)
    {
        theContrast = item.theContrast;
    }

    let theBrightness = 1;
    if (item.theBrightness !== undefined)
    {
        theBrightness = item.theBrightness;
    }

    let theHue = 0;
    if (item.theHue !== undefined)
    {
        theHue = item.theHue;
    }

    let theSaturation = 1;
    if (item.theSaturation !== undefined)
    {
        theSaturation = item.theSaturation;
    }

    let theGrayscale = 0;
    if (item.theGrayscale !== undefined)
    {
        theGrayscale = item.theGrayscale;
    }

    let theInvert = 0;
    if (item.theInvert !== undefined)
    {
        theInvert = item.theInvert;
    }

    let theBlur = 0;
    if (item.theBlur !== undefined)
    {
        theBlur = item.theBlur;
    }

    let theSepia = 0;
    if (item.theSepia !== undefined)
    {
        theSepia = item.theSepia;
    }

    //-//

    // zIndex
    if (ge('zIndexInput'))
    {
        ge('zIndexInput').value = theLayer;
    }

    // size
    if (ge('sizeInput'))
    {
        ge('sizeInput').value = sizeX;
    }

    // sizeSlider
    if (ge('sizeSlider'))
    {
        ge('sizeSlider').value = sizeX;
    }

    //-//

    // rotationInput
    if (ge('rotationInput'))
    {
        ge('rotationInput').value = rotationAmount;
    }

    // rotationSlider
    if (ge('rotationSlider'))
    {
        ge('rotationSlider').value = rotationAmount;
    }

    //-//

    if (ge('posXInput'))
    {
        ge('posXInput').value = posX;
    }

    if (ge('posXSlider'))
    {
        ge('posXSlider').value = posX;
    }

    //-//

    if (ge('posYInput'))
    {
        ge('posYInput').value = posY;
    }

    if (ge('posYSlider'))
    {
        ge('posYSlider').value = posY;
    }

    //-//

    if (ge('opacityInput'))
    {
        ge('opacityInput').value = theOpacity;
    }

    if (ge('opacitySlider'))
    {
        ge('opacitySlider').value = theOpacity;
    }

    //-//

    // contrast input value
    if (ge('contrastInput'))
    {
        ge('contrastInput').value = theContrast;
    }

    // contrast slider value
    if (ge('contrastSlider'))
    {
        ge('contrastSlider').value = theContrast;
    }

    //-//

    // brightness input value
    if (ge('brightnessInput'))
    {
        ge('brightnessInput').value = theBrightness;
    }

    // brightness slider value
    if (ge('brightnessSlider'))
    {
        ge('brightnessSlider').value = theBrightness;
    }

    //-//

    // hue input value
    if (ge('hueInput'))
    {
        ge('hueInput').value = theHue;
    }

    // hue slider value
    if (ge('hueSlider'))
    {
        ge('hueSlider').value = theHue;
    }

    //-//

    // saturation input value
    if (ge('saturationInput'))
    {
        ge('saturationInput').value = theSaturation;
    }

    // saturation slider value
    if (ge('saturationSlider'))
    {
        ge('saturationSlider').value = theSaturation;
    }

    //-//

    // grayscale input value
    if (ge('grayScaleInput'))
    {
        ge('grayScaleInput').value = theGrayscale;
    }

    // grayscale slider value
    if (ge('grayScaleSlider'))
    {
        ge('grayScaleSlider').value = theGrayscale;
    }

    //-//

    // invert input value
    if (ge('invertInput'))
    {
        ge('invertInput').value = theInvert;
    }

    // invert slider value
    if (ge('invertSlider'))
    {
        ge('invertSlider').value = theInvert;
    }

    //-//

    // blur input value
    if (ge('blurInput'))
    {
        ge('blurInput').value = theBlur;
    }

    // blur slider value
    if (ge('blurSlider'))
    {
        ge('blurSlider').value = theBlur;
    }

    //-//

    // sepia input value
    if (ge('sepiaInput'))
    {
        ge('sepiaInput').value = theSepia;
    }

    // sepia slider value
    if (ge('sepiaSlider'))
    {
        ge('sepiaSlider').value = theSepia;
    }
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2000-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

