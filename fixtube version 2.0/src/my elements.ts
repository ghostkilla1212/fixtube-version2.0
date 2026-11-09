let intervallId: number;

const hintergrundAufgabe = (): void => {
    // TypeScript verlangt eine Typprüfung für DOM-Elemente
    const button = document.querySelector('.mein-button-klassenname') as HTMLButtonElement | null;
    
    if (button) {
        button.click();
    }
};

intervallId = window.setInterval(hintergrundAufgabe, 5000);
