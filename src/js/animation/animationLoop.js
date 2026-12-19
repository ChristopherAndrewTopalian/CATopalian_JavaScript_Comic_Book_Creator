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

