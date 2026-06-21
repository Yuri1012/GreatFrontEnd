(() => {
    const $inputEl = document.querySelector('input');
    const $submitbuttonEl = document.querySelector('#submit');
    const $todoListEl = document.querySelector('ul');

    function addTask(label){
        const $newTaskElement = document.createElement('li');
        const $span = document.createElement('span');
        $newTaskElement.appendChild($span);
        $span.textContent = label;

        const $btn = document.createElement('button');
        $btn.textContent = 'Delete';
        $newTaskElement.appendChild($btn);
        $todoListEl.append($newTaskElement)
    }

    function deleteTask($itemEl){
        $itemEl.parentNode.removeChild($itemEl);
    }

    $submitbuttonEl.addEventListener('click',() => {
        const label = $inputEl.value.trim();
        if (label === ''){
            return;
        }
        addTask(label);
        $inputEl.value = '';
    });

    $todoListEl.addEventListener('click', (event) => {
        if (event.target.matches('button')){
            deleteTask(event.target.parentNode);
        }

    });

})();