function openDialog() {
    dialog.classList.add('visible');
    dialog.showModal();
    setTimeout(() => {
        closeDialog() 
    }, 5000)
    document.body.classList.add('no-scroll');
}

function closeDialog() {
    dialog.classList.remove('visible');
    dialog.close();
    document.body.classList.remove('no-scroll');
}