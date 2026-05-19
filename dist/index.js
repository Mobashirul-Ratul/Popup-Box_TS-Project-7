const subBtn = document.getElementById('btn');
subBtn.addEventListener(`click`, () => {
    document.querySelector('.popup').classList.add('addStyle');
});
document.getElementById('okBtn').addEventListener(`click`, () => {
    document.querySelector('.popup').classList.remove('addStyle');
});
export {};
//# sourceMappingURL=index.js.map