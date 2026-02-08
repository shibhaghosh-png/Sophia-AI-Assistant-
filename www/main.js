$(document).ready(function() {
    // Initialize textillate on the element with the class 'tlt'    
    $('.text').textillate({
        loop: true,
        sync: true,
        in: {
            effect: 'bounceIn',
            delay: 100,
            shuffle: false
        },
        out: {
            effect: 'bounceOut',
            delay: 100,
            shuffle: false
        }
    });
});