(() => {

    const counterAss = document.querySelector('h2#counterAss');
    const asideAss = document.querySelector('aside.ass');
    const initialOffset = asideAss.offsetTop;

    const randomAss = () => {
        return Math.floor(Math.random() * (10000 - 0 + 1)) + 0;
    }

    const setAss = num => {
        counterAss.innerHTML = num;
    }

    const handleScroll = () => {
        if (window.innerWidth <= 900) {
            return;
        }

        const scrollY = window.scrollY;
        asideAss.style.top = (initialOffset + scrollY) + "px";
    }

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);

    setAss(randomAss());

})();