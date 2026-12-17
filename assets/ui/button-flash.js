function changeImage(image) {
    if (!image) return;
    if (!image.dataset.origSrc) {
        image.dataset.origSrc = image.getAttribute("src");
    }

    var origSrc = image.dataset.origSrc;
    var extIndex = origSrc.lastIndexOf(".");
    if (extIndex === -1) return;

    var pressedSrc = origSrc.substring(0, extIndex) + "_i" + origSrc.substring(extIndex);

    clearTimeout(image._flashTimer);

    var probe = new Image();
    probe.onload = function () {
        image.src = pressedSrc;
        image._flashTimer = setTimeout(function () {
            image.src = origSrc;
        }, 75);
    };
    probe.src = pressedSrc;
}