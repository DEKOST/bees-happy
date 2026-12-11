(function (w) {
  'use strict';

  function checkIsMobile() {
    let check = false;
    (function (a) {
      if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4))) check = true;
    })(navigator.userAgent || navigator.vendor || w.opera);
    return check;
  }

  function getDefaultSource() {
    return checkIsMobile() ? 'BS-MOBILE_SITE' : '';
  }

  var language = 'ru';
  var currency = 'RUB';
  var autoScroll = 'none';
  var bookingSource = getDefaultSource();

  /* Параметры URL: ?lang=, ?currency=, ?room-type=, ?tl-room= (паритет со старым сайтом) */
  var params = new URLSearchParams(w.location.search);

  var langParam = params.get('lang');
  if (langParam) language = langParam;

  var currencyParam = params.get('currency');
  if (currencyParam) currency = currencyParam;

  var roomType = params.get('room-type') || params.get('tl-room');
  if (roomType && !/^\d{3,}$/.test(roomType)) roomType = null;

  /* Старый код: профиль «TL-EXPRESS.rooms» без tl-room, «TL-EXPRESS» с tl-room */
  var formProfile = roomType ? 'TL-EXPRESS' : 'TL-EXPRESS.rooms';

  var q = [
    ['setContext', formProfile, language],
    ['embed', 'booking-form', {
      gpPagePath: '/contacts.html',
      bfPagePath: '/booking/',
      provider: '58146',
      theme: 'express-yellow',
      container: 'tl-booking-form',
      adults: '2',
      language: language,
      languageRegion: null,
      currency: currency,
      autoScroll: autoScroll,
      accommodationMode: 'auto',
      source: bookingSource,
      defaultCitizenship: 'RUS'
    }],
    ['embed', 'smart-widget', { key: '4b0cdbe8-98b9-45eb-8cd6-00003a710100' }],
    ['embed', 'ai-chat', {
      providerId: parseInt('58146', 10),
      theme: 'express-yellow',
      widget: { enabled: false }
    }],
    ['embed', 'internet-access-monitor', {
      provider: parseInt('58146', 10),
      enabled: true,
      theme: 'express-yellow',
      container: 'tl-booking-form',
      adults: '2',
      language: language,
      languageRegion: null,
      currency: currency,
      accommodationMode: 'auto',
      source: bookingSource,
      defaultCitizenship: 'RUS'
    }]
  ];

  function init() {
    var d = w.document;
    if (!d.getElementById('tl-booking-form')) return;

    if (!d.body.hasAttribute('data-booking-page') && w.matchMedia && w.matchMedia('(max-width: 767px)').matches) {
      var widget = d.querySelector('.booking-widget');
      if (widget) widget.classList.add('booking-widget--mobile');
      var fb = d.querySelector('.booking-widget__fallback');
      if (fb) {
        fb.innerHTML = '<a href="booking/">Забронировать</a>';
      }
      return;
    }

    var h = ['ru-ibe.tlintegration.ru', 'ibe.tlintegration.ru', 'ibe.tlintegration.com'];

    var t = w.travelline = (w.travelline || {}), ti = t.integration = (t.integration || {});
    ti.__cq = ti.__cq ? ti.__cq.concat(q) : q;
    if (!ti.__loader) {
      ti.__loader = true;
      var c = d.getElementsByTagName('head')[0] || d.getElementsByTagName('body')[0];
      function e(s, f) { return function () { w.TL || (c.removeChild(s), f()); }; }
      (function l(list) {
        if (list.length === 0) return;
        var s = d.createElement('script');
        s.type = 'text/javascript';
        s.async = true;
        s.src = 'https://' + list[0] + '/integration/loader.js';
        s.onerror = s.onload = e(s, function () { l(list.slice(1)); });
        c.appendChild(s);
      })(h);
    }
  }

  if (w.document.readyState === 'loading') {
    w.document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);