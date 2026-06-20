(() => {
    // 🌟 优雅修复：在闭包的作用域内部安全地抓取 DOM，防止 null 乱飞
    const redLight = document.getElementById('red-light');
    const yellowLight = document.getElementById('yellow-light');
    const greenLight = document.getElementById('green-light');

    // 绿灯 3000ms, 黄灯 500ms, 红灯 4000ms
    const CONFIG = [
        { element: greenLight, duration: 3000, className: 'green' },
        { element: yellowLight, duration: 500, className: 'yellow' },
        { element: redLight, duration: 4000, className: 'red' }
    ];

    let currentIndex = 0;

    function changeLight() {
        const current = CONFIG[currentIndex];

        // 强力清空所有灯的激活状态
        greenLight.classList.remove('active');
        yellowLight.classList.remove('active');
        redLight.classList.remove('active');

        // 仅点亮当前那盏灯
        current.element.classList.add('active');

        // 算出下一盏灯的索引，并安排定时任务
        currentIndex = (currentIndex + 1) % CONFIG.length;
        setTimeout(changeLight, current.duration);
    }

    // 引擎点火启动
    changeLight();
})();