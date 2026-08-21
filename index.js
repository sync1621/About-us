document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.qa-item');

    items.forEach(item => {
        const question = item.querySelector('.qa-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            items.forEach(other => other.classList.remove('active'));

            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
});