(() => {

    const btn = document.querySelector('button.textBtn');


    const movBtn = () => {
        const lengthWidth = window.innerWidth - 171.533;
        const lengthHeight = window.innerHeight - 50;
        const top = randomNum(lengthHeight, 0);
        const left = randomNum(lengthWidth, 0);

        if (btn.style.position != 'absolute') {
            btn.style.position = 'absolute';
        }

        btn.style.top = top + 'px';
        btn.style.left = left + 'px';
    }

    const randomNum = (max, min) => {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    btn.addEventListener('mouseenter', movBtn);

})();