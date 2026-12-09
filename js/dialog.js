function openDialog() {
    dialog.showModal();
    setTimeout(() => {
        closeDialog() 
    }, 5000)
    document.body.classList.add('no-scroll');
}

function closeDialog() {
    dialog.close();
    document.body.classList.remove('no-scroll');
}