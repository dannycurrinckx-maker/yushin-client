// Watermerk uitgeschakeld op verzoek van de eigenaar.
// De vorige versie (dynamisch watermerk met naam, e-mail en tijdstip) staat in de
// git-historiek van deze repo, commit voor "Watermerk uitgeschakeld".
// Dit bestand verwijdert enkel een eventueel nog aanwezige overlay.
(function () {
  "use strict";
  var el = document.getElementById("yushin-watermark-overlay");
  if (el) el.remove();
})();
