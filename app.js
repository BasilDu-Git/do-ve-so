/**
 * app.js - Ứng dụng Dò Vé Số Kiến Thiết 3 Miền (Nam - Trung - Bắc)
 * Thuần Vanilla JavaScript (ES2020+), không dùng thư viện ngoài.
 */
(function () {
  'use strict';

  // ============================================================================
  // 1. CẤU HÌNH ĐÀI MỞ THƯỞNG (ĐỦ 21 ĐÀI MIỀN NAM, 14 ĐÀI MIỀN TRUNG, MIỀN BẮC)
  // ============================================================================
  const STATIONS = [
    // --- 21 ĐÀI MIỀN NAM ---
    { code: 'tp-hcm', name: 'TP.HCM', region: 'MN', days: [1, 6], aliases: ['hcm', 'tp hcm', 'tphcm', 'ho chi minh', 'tp ho chi minh', 'thanh pho ho chi minh', 'sai gon', 'saigon', 'xshcm'] },
    { code: 'dong-thap', name: 'Đồng Tháp', region: 'MN', days: [1], aliases: ['dong thap', 'dt', 'xsdt'] },
    { code: 'ca-mau', name: 'Cà Mau', region: 'MN', days: [1], aliases: ['ca mau', 'cm', 'xscm'] },
    { code: 'ben-tre', name: 'Bến Tre', region: 'MN', days: [2], aliases: ['ben tre', 'bt', 'btr', 'xsbt'] },
    { code: 'vung-tau', name: 'Vũng Tàu', region: 'MN', days: [2], aliases: ['vung tau', 'ba ria vung tau', 'brvt', 'vt', 'xsvt'] },
    { code: 'bac-lieu', name: 'Bạc Liêu', region: 'MN', days: [2], aliases: ['bac lieu', 'bl', 'xsbl'] },
    { code: 'dong-nai', name: 'Đồng Nai', region: 'MN', days: [3], aliases: ['dong nai', 'dn', 'xsdn'] },
    { code: 'can-tho', name: 'Cần Thơ', region: 'MN', days: [3], aliases: ['can tho', 'ct', 'xsct'] },
    { code: 'soc-trang', name: 'Sóc Trăng', region: 'MN', days: [3], aliases: ['soc trang', 'st', 'xsst'] },
    { code: 'tay-ninh', name: 'Tây Ninh', region: 'MN', days: [4], aliases: ['tay ninh', 'tn', 'xstn'] },
    { code: 'an-giang', name: 'An Giang', region: 'MN', days: [4], aliases: ['an giang', 'ag', 'xsag'] },
    { code: 'binh-thuan', name: 'Bình Thuận', region: 'MN', days: [4], aliases: ['binh thuan', 'bth', 'xsbth'] },
    { code: 'vinh-long', name: 'Vĩnh Long', region: 'MN', days: [5], aliases: ['vinh long', 'vl', 'xsvl'] },
    { code: 'binh-duong', name: 'Bình Dương', region: 'MN', days: [5], aliases: ['binh duong', 'bd', 'xsbd', 'song be'] },
    { code: 'tra-vinh', name: 'Trà Vinh', region: 'MN', days: [5], aliases: ['tra vinh', 'tv', 'xstv'] },
    { code: 'long-an', name: 'Long An', region: 'MN', days: [6], aliases: ['long an', 'la', 'xsla'] },
    { code: 'binh-phuoc', name: 'Bình Phước', region: 'MN', days: [6], aliases: ['binh phuoc', 'bp', 'xsbp'] },
    { code: 'hau-giang', name: 'Hậu Giang', region: 'MN', days: [6], aliases: ['hau giang', 'hg', 'xshg'] },
    { code: 'tien-giang', name: 'Tiền Giang', region: 'MN', days: [0], aliases: ['tien giang', 'tg', 'xstg'] },
    { code: 'kien-giang', name: 'Kiên Giang', region: 'MN', days: [0], aliases: ['kien giang', 'kg', 'xskg'] },
    { code: 'da-lat', name: 'Đà Lạt', region: 'MN', days: [0], aliases: ['da lat', 'lam dong', 'da lat lam dong', 'dl', 'ld', 'xsdl', 'xsld'] },

    // --- 14 ĐÀI MIỀN TRUNG ---
    { code: 'thua-thien-hue', name: 'Thừa Thiên Huế', region: 'MT', days: [0, 1], aliases: ['thua thien hue', 'hue', 'tt hue', 'tth', 'xstth'] },
    { code: 'phu-yen', name: 'Phú Yên', region: 'MT', days: [1], aliases: ['phu yen', 'py', 'xspy'] },
    { code: 'dak-lak', name: 'Đắk Lắk', region: 'MT', days: [2], aliases: ['dak lak', 'dac lac', 'daklak', 'daclac', 'dlk', 'xsdlk'] },
    { code: 'quang-nam', name: 'Quảng Nam', region: 'MT', days: [2], aliases: ['quang nam', 'qnm', 'qna', 'xsqnm', 'xsqna'] },
    { code: 'da-nang', name: 'Đà Nẵng', region: 'MT', days: [3, 6], aliases: ['da nang', 'dng', 'dna', 'xsdng', 'xsdna'] },
    { code: 'khanh-hoa', name: 'Khánh Hòa', region: 'MT', days: [0, 3], aliases: ['khanh hoa', 'kh', 'xskh', 'nha trang'] },
    { code: 'binh-dinh', name: 'Bình Định', region: 'MT', days: [4], aliases: ['binh dinh', 'bdi', 'xsbdi'] },
    { code: 'quang-tri', name: 'Quảng Trị', region: 'MT', days: [4], aliases: ['quang tri', 'qt', 'xsqt'] },
    { code: 'quang-binh', name: 'Quảng Bình', region: 'MT', days: [4], aliases: ['quang binh', 'qb', 'xsqb'] },
    { code: 'gia-lai', name: 'Gia Lai', region: 'MT', days: [5], aliases: ['gia lai', 'gl', 'xsgl'] },
    { code: 'ninh-thuan', name: 'Ninh Thuận', region: 'MT', days: [5], aliases: ['ninh thuan', 'nt', 'xsnt'] },
    { code: 'quang-ngai', name: 'Quảng Ngãi', region: 'MT', days: [6], aliases: ['quang ngai', 'qng', 'xsqng'] },
    { code: 'dak-nong', name: 'Đắk Nông', region: 'MT', days: [6], aliases: ['dak nong', 'dac nong', 'daknong', 'dno', 'xsdno'] },
    { code: 'kon-tum', name: 'Kon Tum', region: 'MT', days: [0], aliases: ['kon tum', 'kontum', 'kt', 'xskt'] },

    // --- MIỀN BẮC ---
    { code: 'mien-bac', name: 'Miền Bắc', region: 'MB', days: [0, 1, 2, 3, 4, 5, 6], aliases: ['mien bac', 'mb', 'xsmb', 'hn', 'ha noi', 'thu do', 'quang ninh', 'bac ninh', 'hai phong', 'nam dinh', 'thai binh', 'xo so mien bac'] }
  ];

  const WEEKLY_SCHEDULE = {
    MN: {
      0: ['tien-giang', 'kien-giang', 'da-lat'],
      1: ['tp-hcm', 'dong-thap', 'ca-mau'],
      2: ['ben-tre', 'vung-tau', 'bac-lieu'],
      3: ['dong-nai', 'can-tho', 'soc-trang'],
      4: ['tay-ninh', 'an-giang', 'binh-thuan'],
      5: ['vinh-long', 'binh-duong', 'tra-vinh'],
      6: ['tp-hcm', 'long-an', 'binh-phuoc', 'hau-giang']
    },
    MT: {
      0: ['khanh-hoa', 'kon-tum', 'thua-thien-hue'],
      1: ['thua-thien-hue', 'phu-yen'],
      2: ['dak-lak', 'quang-nam'],
      3: ['da-nang', 'khanh-hoa'],
      4: ['binh-dinh', 'quang-tri', 'quang-binh'],
      5: ['gia-lai', 'ninh-thuan'],
      6: ['da-nang', 'quang-ngai', 'dak-nong']
    },
    MB: {
      0: ['mien-bac'],
      1: ['mien-bac'],
      2: ['mien-bac'],
      3: ['mien-bac'],
      4: ['mien-bac'],
      5: ['mien-bac'],
      6: ['mien-bac']
    }
  };

  const MB_SUBTITLE_BY_DOW = {
    0: 'Thái Bình',
    1: 'Hà Nội',
    2: 'Quảng Ninh',
    3: 'Bắc Ninh',
    4: 'Hà Nội',
    5: 'Hải Phòng',
    6: 'Nam Định'
  };

  const REGION_META = {
    MN: { name: 'Miền Nam', startSec: 16 * 3600 + 15 * 60, endSec: 16 * 3600 + 45 * 60, timeLabel: '16:15', ticketDigits: 6 },
    MT: { name: 'Miền Trung', startSec: 17 * 3600 + 15 * 60, endSec: 17 * 3600 + 45 * 60, timeLabel: '17:15', ticketDigits: 6 },
    MB: { name: 'Miền Bắc', startSec: 18 * 3600 + 15 * 60, endSec: 18 * 3600 + 30 * 60, timeLabel: '18:15', ticketDigits: 5 }
  };

  const PRIZE_ROWS_MN_MT = [
    { key: 'DB', label: 'ĐB', fullName: 'Giải Đặc biệt', digits: 6, count: 1, money: 2000000000 },
    { key: 'G1', label: 'G1', fullName: 'Giải Nhất', digits: 5, count: 1, money: 30000000 },
    { key: 'G2', label: 'G2', fullName: 'Giải Nhì', digits: 5, count: 1, money: 15000000 },
    { key: 'G3', label: 'G3', fullName: 'Giải Ba', digits: 5, count: 2, money: 10000000 },
    { key: 'G4', label: 'G4', fullName: 'Giải Tư', digits: 5, count: 7, money: 3000000 },
    { key: 'G5', label: 'G5', fullName: 'Giải Năm', digits: 4, count: 1, money: 1000000 },
    { key: 'G6', label: 'G6', fullName: 'Giải Sáu', digits: 4, count: 3, money: 400000 },
    { key: 'G7', label: 'G7', fullName: 'Giải Bảy', digits: 3, count: 1, money: 200000 },
    { key: 'G8', label: 'G8', fullName: 'Giải Tám', digits: 2, count: 1, money: 100000 }
  ];

  const PRIZE_ROWS_MB = [
    { key: 'DB', label: 'ĐB', fullName: 'Giải Đặc biệt', digits: 5, count: 1, money: 500000000 },
    { key: 'G1', label: 'G1', fullName: 'Giải Nhất', digits: 5, count: 1, money: 10000000 },
    { key: 'G2', label: 'G2', fullName: 'Giải Nhì', digits: 5, count: 2, money: 5000000 },
    { key: 'G3', label: 'G3', fullName: 'Giải Ba', digits: 5, count: 6, money: 1000000 },
    { key: 'G4', label: 'G4', fullName: 'Giải Tư', digits: 4, count: 4, money: 400000 },
    { key: 'G5', label: 'G5', fullName: 'Giải Năm', digits: 4, count: 6, money: 200000 },
    { key: 'G6', label: 'G6', fullName: 'Giải Sáu', digits: 3, count: 3, money: 100000 },
    { key: 'G7', label: 'G7', fullName: 'Giải Bảy', digits: 2, count: 4, money: 40000 }
  ];

  const LIVE_API_URL = 'https://api.383.im/lottery/live.json';
  const XSKT_LIVE_HTTP = {
    MN: 'https://tttt.xskt.com.vn/zzz/ttttxs-s.jsp?areaCode=MN&s=0',
    MT: 'https://tttt.xskt.com.vn/zzz/ttttxs-s.jsp?areaCode=MT&s=0',
    MB: 'https://ttttmb.xskt.com.vn/zzz/ttttxs-s.jsp?areaCode=MB&s=0'
  };
  const XSKT_LIVE_SSE = {
    MN: 'https://njs.xskt.com.vn/sse?channel=XSKTMN',
    MT: 'https://njs.xskt.com.vn/sse?channel=XSKTMT',
    MB: 'https://njs.xskt.com.vn/sse?channel=XSKTMB'
  };
  const XSKT_DIRECT_HTML = {
    MN: 'https://xskt.com.vn/xsmn',
    MT: 'https://xskt.com.vn/xsmt',
    MB: 'https://xskt.com.vn/xsmb'
  };
  const XSKT_PRV_CODE_MAP = {
    HCM: 'tp-hcm', DT: 'dong-thap', CM: 'ca-mau',
    BT: 'ben-tre', VT: 'vung-tau', BL: 'bac-lieu',
    DN: 'dong-nai', CT: 'can-tho', ST: 'soc-trang',
    TN: 'tay-ninh', AG: 'an-giang', BTH: 'binh-thuan',
    VL: 'vinh-long', BD: 'binh-duong', TV: 'tra-vinh',
    LA: 'long-an', BP: 'binh-phuoc', HG: 'hau-giang',
    TG: 'tien-giang', KG: 'kien-giang', LD: 'da-lat', DL: 'da-lat',
    TTH: 'thua-thien-hue', PY: 'phu-yen',
    DLK: 'dak-lak', QNM: 'quang-nam', QNA: 'quang-nam',
    DNG: 'da-nang', DNA: 'da-nang', KH: 'khanh-hoa',
    BDI: 'binh-dinh', QT: 'quang-tri', QB: 'quang-binh',
    GL: 'gia-lai', NT: 'ninh-thuan',
    QNG: 'quang-ngai', DNO: 'dak-nong', KT: 'kon-tum',
    MB: 'mien-bac'
  };

  const POLL_INTERVAL_MS = 5000;
  const SLOT_INTERVAL_MS = 200;
  const MAX_DAYS_BACK = 31;
  const RETENTION_DAYS = 32;
  const CLAIM_DEADLINE_DAYS = 30;
  const CLAIM_URGENT_DAYS = 5;
  const CONFETTI_CDN_URL = 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js';
  const THEME_STORAGE_KEY = 'doveso_theme';
  const LIVE_CACHE_KEY_PREFIX = 'doveso_live_';

  const T_POLL_START = 16 * 3600;
  const T_FIRST_DRAW = 16 * 3600 + 15 * 60;
  const T_STOP_POLL = 18 * 3600 + 45 * 60;

  const DOW_NAMES_VI = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

  // ============================================================================
  // 2. TIỆN ÍCH CHUỖI, TIẾNG VIỆT KHÔNG DẤU & NGÀY GIỜ ASIA/HO_CHI_MINH
  // ============================================================================
  function normalizeText(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, 'd')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const STATION_MAP = new Map();
  STATIONS.forEach(st => {
    st.normName = normalizeText(st.name);
    st.normAliases = [st.normName, normalizeText(st.code), ...st.aliases.map(normalizeText)];
    STATION_MAP.set(st.code, st);
  });

  function getVNNow(customDateObj) {
    const now = customDateObj || new Date();
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).formatToParts(now);

    const get = type => parts.find(p => p.type === type)?.value || '00';
    const year = get('year');
    const month = get('month');
    const day = get('day');
    const hour = Number(get('hour')) % 24;
    const minute = Number(get('minute'));
    const second = Number(get('second'));
    const ymd = `${year}-${month}-${day}`;
    const secOfDay = hour * 3600 + minute * 60 + second;

    return { year, month, day, hour, minute, second, ymd, secOfDay };
  }

  function parseYMD(ymd) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(ymd || ''))) return null;
    const [y, m, d] = ymd.split('-').map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
    return dt;
  }

  function formatYMD(dt) {
    const y = dt.getUTCFullYear();
    const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
    const d = String(dt.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function subtractDays(ymd, days) {
    const dt = parseYMD(ymd);
    if (!dt) return ymd;
    dt.setUTCDate(dt.getUTCDate() - days);
    return formatYMD(dt);
  }

  function diffDays(olderYmd, newerYmd) {
    const d1 = parseYMD(olderYmd);
    const d2 = parseYMD(newerYmd);
    if (!d1 || !d2) return NaN;
    return Math.round((d2.getTime() - d1.getTime()) / 86400000);
  }

  function formatDisplayDate(ymd) {
    const dt = parseYMD(ymd);
    if (!dt) return ymd || '';
    const [y, m, d] = ymd.split('-');
    const dow = DOW_NAMES_VI[dt.getUTCDay()];
    return `${dow}, ${d}/${m}/${y}`;
  }

  function formatShortDate(ymd) {
    if (!ymd || !ymd.includes('-')) return '';
    const [y, m, d] = ymd.split('-');
    return `${d}/${m}/${y}`;
  }

  function formatCountdown(totalSeconds) {
    const s = Math.max(0, Math.floor(totalSeconds));
    const hh = String(Math.floor(s / 3600)).padStart(2, '0');
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
  }

  function formatCurrencyVND(amount) {
    return `${Number(amount || 0).toLocaleString('vi-VN')} đ`;
  }

  function formatVietnameseMoneyWords(amount) {
    let rem = Math.floor(Number(amount || 0));
    if (rem <= 0) return '0 đồng';
    const parts = [];
    const ty = Math.floor(rem / 1000000000);
    rem %= 1000000000;
    const trieu = Math.floor(rem / 1000000);
    rem %= 1000000;
    const nghin = Math.floor(rem / 1000);
    rem %= 1000;

    if (ty > 0) parts.push(`${ty} tỷ`);
    if (trieu > 0) parts.push(`${trieu} triệu`);
    if (nghin > 0) parts.push(`${nghin} nghìn`);
    if (rem > 0) parts.push(`${rem}`);
    return `${parts.join(' ')} đồng`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ============================================================================
  // 3. TRA CỨU LỊCH ĐÀI MỞ THƯỞNG THEO NGÀY
  // ============================================================================
  function getScheduledStationsForDate(ymd) {
    const dt = parseYMD(ymd);
    const dow = dt ? dt.getUTCDay() : 0;
    return {
      MN: (WEEKLY_SCHEDULE.MN[dow] || []).map(c => STATION_MAP.get(c)).filter(Boolean),
      MT: (WEEKLY_SCHEDULE.MT[dow] || []).map(c => STATION_MAP.get(c)).filter(Boolean),
      MB: (WEEKLY_SCHEDULE.MB[dow] || []).map(c => STATION_MAP.get(c)).filter(Boolean)
    };
  }

  function isStationScheduledOnDate(station, ymd) {
    if (!station) return false;
    const dt = parseYMD(ymd);
    if (!dt) return false;
    return station.days.includes(dt.getUTCDay());
  }

  function resolveStation(rawInput, preferredYmd) {
    const q = normalizeText(rawInput);
    if (!q) return null;

    for (const st of STATIONS) {
      if (st.normAliases.includes(q)) return st;
    }

    const prefixMatches = STATIONS.filter(st =>
      st.normAliases.some(al => al.startsWith(q))
    );
    if (prefixMatches.length > 0) {
      if (preferredYmd) {
        const onDate = prefixMatches.find(st => isStationScheduledOnDate(st, preferredYmd));
        if (onDate) return onDate;
      }
      return prefixMatches[0];
    }

    if (q.length >= 2) {
      const subMatches = STATIONS.filter(st =>
        st.normAliases.some(al => al.includes(q))
      );
      if (subMatches.length > 0) {
        if (preferredYmd) {
          const onDate = subMatches.find(st => isStationScheduledOnDate(st, preferredYmd));
          if (onDate) return onDate;
        }
        return subMatches[0];
      }
    }

    return null;
  }

  // ============================================================================
  // 4. LOGIC DÒ VÉ SỐ 3 MIỀN (GIỮ NGUYÊN TUYỆT ĐỐI CƠ CẤU GIẢI & CỘNG DỒN)
  // ============================================================================
  function countTailDiffs(a, b) {
    let diffs = 0;
    for (let i = 1; i < a.length; i++) {
      if (a[i] !== b[i]) diffs++;
    }
    return diffs;
  }

  const MB_SYMBOL_REGEX = /^\d{1,2}[A-Z]{2}$/;

  function evaluateTicket(ticket, stationData, region, mbOptions = {}) {
    const wins = [];
    const hitNumbersByPrize = {};
    const prizes = stationData?.prizes || {};

    const markHit = (prizeKey, num) => {
      if (!hitNumbersByPrize[prizeKey]) hitNumbersByPrize[prizeKey] = new Set();
      hitNumbersByPrize[prizeKey].add(num);
    };

    if (region === 'MN' || region === 'MT') {
      const dbArr = Array.isArray(prizes.DB) ? prizes.DB : [];
      for (const rawDb of dbArr) {
        const db = String(rawDb || '').trim();
        if (!/^\d{6}$/.test(db)) continue;

        if (ticket === db) {
          wins.push({
            prizeKey: 'DB',
            prizeName: 'Giải Đặc biệt',
            matchedNumber: db,
            ruleDesc: `Trùng cả 6 chữ số ${db}`,
            amount: 2000000000
          });
          markHit('DB', db);
        } else if (ticket[0] !== db[0] && ticket.slice(1) === db.slice(1)) {
          wins.push({
            prizeKey: 'PHU_DB',
            prizeName: 'Giải Phụ đặc biệt',
            matchedNumber: db,
            ruleDesc: `Sai chữ số đầu, trùng 5 số cuối Giải ĐB (${db.slice(1)})`,
            amount: 50000000
          });
          markHit('DB', db);
        } else if (ticket[0] === db[0] && countTailDiffs(ticket, db) === 1) {
          wins.push({
            prizeKey: 'KK',
            prizeName: 'Giải Khuyến khích',
            matchedNumber: db,
            ruleDesc: `Đúng chữ số đầu (${db[0]}), chỉ sai 1 trong 5 chữ số còn lại của Giải ĐB (${db})`,
            amount: 6000000
          });
          markHit('DB', db);
        }
      }

      const regularSpecs = PRIZE_ROWS_MN_MT.filter(r => r.key !== 'DB');
      for (const spec of regularSpecs) {
        const arr = Array.isArray(prizes[spec.key]) ? prizes[spec.key] : [];
        const tail = ticket.slice(-spec.digits);
        for (const rawNum of arr) {
          const num = String(rawNum || '').trim();
          if (num.length === spec.digits && tail === num) {
            wins.push({
              prizeKey: spec.key,
              prizeName: spec.fullName,
              matchedNumber: num,
              ruleDesc: `Trùng ${spec.digits} số cuối (${num})`,
              amount: spec.money
            });
            markHit(spec.key, num);
          }
        }
      }
    } else if (region === 'MB') {
      const dbArr = Array.isArray(prizes.DB) ? prizes.DB : [];
      const maDB = Array.isArray(stationData?.maDB)
        ? stationData.maDB.map(c => String(c).trim().toUpperCase()).filter(Boolean)
        : [];
      const typedCode = String(mbOptions.symbolCode || '').trim().toUpperCase();
      const tickChoice =
        mbOptions.symbolTick === 'match'
          ? 'match'
          : mbOptions.symbolTick === 'diff'
            ? 'diff'
            : '';

      for (const rawDb of dbArr) {
        const db = String(rawDb || '').trim();
        if (!/^\d{5}$/.test(db)) continue;

        if (ticket === db) {
          let hasSymbolDecision = false;
          let isSpecial = false;
          let symbolExplain = '';

          if (typedCode && MB_SYMBOL_REGEX.test(typedCode)) {
            hasSymbolDecision = true;
            isSpecial = maDB.includes(typedCode);
            symbolExplain = isSpecial
              ? `ký hiệu ${typedCode} trùng Mã ĐB`
              : maDB.length > 0
                ? `ký hiệu ${typedCode} khác Mã ĐB (${maDB.join(', ')})`
                : `ký hiệu ${typedCode} khác Mã ĐB`;
          } else if (tickChoice === 'match') {
            hasSymbolDecision = true;
            isSpecial = true;
            symbolExplain = 'cùng ký hiệu ĐB';
          } else if (tickChoice === 'diff') {
            hasSymbolDecision = true;
            isSpecial = false;
            symbolExplain = 'khác ký hiệu ĐB';
          }

          if (hasSymbolDecision) {
            if (isSpecial) {
              wins.push({
                prizeKey: 'DB',
                prizeName: 'Giải Đặc biệt',
                matchedNumber: db,
                ruleDesc: `Trùng 5 số Giải ĐB (${db}) - ${symbolExplain}`,
                amount: 500000000
              });
            } else {
              wins.push({
                prizeKey: 'PHU_DB',
                prizeName: 'Giải Phụ đặc biệt',
                matchedNumber: db,
                ruleDesc: `Trùng 5 số Giải ĐB (${db}) - ${symbolExplain}`,
                amount: 25000000
              });
            }
            markHit('DB', db);
          }
        }

        if (ticket.slice(-2) === db.slice(-2)) {
          wins.push({
            prizeKey: 'KK',
            prizeName: 'Giải Khuyến khích',
            matchedNumber: db,
            ruleDesc: `Trùng 2 số cuối Giải ĐB (${db.slice(-2)})`,
            amount: 40000
          });
          markHit('DB', db);
        }
      }

      const regularSpecs = PRIZE_ROWS_MB.filter(r => r.key !== 'DB');
      for (const spec of regularSpecs) {
        const arr = Array.isArray(prizes[spec.key]) ? prizes[spec.key] : [];
        const tail = ticket.slice(-spec.digits);
        for (const rawNum of arr) {
          const num = String(rawNum || '').trim();
          if (num.length === spec.digits && tail === num) {
            wins.push({
              prizeKey: spec.key,
              prizeName: spec.fullName,
              matchedNumber: num,
              ruleDesc: spec.digits === 5 ? `Trùng cả 5 chữ số (${num})` : `Trùng ${spec.digits} số cuối (${num})`,
              amount: spec.money
            });
            markHit(spec.key, num);
          }
        }
      }
    }

    const totalAmount = wins.reduce((sum, item) => sum + item.amount, 0);
    return {
      isWin: wins.length > 0,
      totalAmount,
      wins,
      hitNumbersByPrize
    };
  }

  // ============================================================================
  // 5. CHUẨN HÓA DỮ LIỆU TỪ FILE TĨNH & API LIVE (https://api.383.im/lottery/live.json)
  // ============================================================================
  function createEmptyDaySkeleton(ymd) {
    const scheduled = getScheduledStationsForDate(ymd);
    const dt = parseYMD(ymd);
    const dow = dt ? dt.getUTCDay() : 0;

    return {
      date: ymd,
      dayOfWeek: dow,
      regions: {
        MN: scheduled.MN.map(st => ({
          code: st.code,
          name: st.name,
          prizes: { DB: [], G1: [], G2: [], G3: [], G4: [], G5: [], G6: [], G7: [], G8: [] }
        })),
        MT: scheduled.MT.map(st => ({
          code: st.code,
          name: st.name,
          prizes: { DB: [], G1: [], G2: [], G3: [], G4: [], G5: [], G6: [], G7: [], G8: [] }
        })),
        MB: scheduled.MB.map(st => ({
          code: st.code,
          name: st.name,
          subtitle: MB_SUBTITLE_BY_DOW[dow] || 'Hà Nội',
          maDB: [],
          prizes: { DB: [], G1: [], G2: [], G3: [], G4: [], G5: [], G6: [], G7: [] }
        }))
      }
    };
  }

  function sanitizePrizeArray(rawVal, digits, maxCount) {
    if (rawVal == null) return [];
    let items = [];
    if (Array.isArray(rawVal)) {
      items = rawVal.flatMap(v => String(v ?? '').split(/[\s,\-|;/]+/));
    } else if (typeof rawVal === 'string' || typeof rawVal === 'number') {
      items = String(rawVal).split(/[\s,\-|;/]+/);
    }
    const clean = [];
    for (const token of items) {
      const trimmed = token.trim();
      if (/^\d+$/.test(trimmed)) {
        if (trimmed.length === digits) {
          clean.push(trimmed);
        } else if (digits === 5 && trimmed.length === 6) {
          clean.push(trimmed.slice(-5));
        }
      }
    }
    return clean.slice(0, maxCount);
  }

  function normalizePrizesObject(rawPrizes, region) {
    const rows = region === 'MB' ? PRIZE_ROWS_MB : PRIZE_ROWS_MN_MT;
    const out = {};
    rows.forEach(r => { out[r.key] = []; });
    if (!rawPrizes || typeof rawPrizes !== 'object') return out;

    const keyAliases = {
      DB: ['DB', 'db', 'ĐB', 'đb', 'special', 'dac_biet', 'dacbiet', 'g0', 'G0', '0'],
      G1: ['G1', 'g1', '1', 'nhat', 'first', 'giai_1', 'giai1'],
      G2: ['G2', 'g2', '2', 'nhi', 'second', 'giai_2', 'giai2'],
      G3: ['G3', 'g3', '3', 'ba', 'third', 'giai_3', 'giai3'],
      G4: ['G4', 'g4', '4', 'tu', 'fourth', 'giai_4', 'giai4'],
      G5: ['G5', 'g5', '5', 'nam', 'fifth', 'giai_5', 'giai5'],
      G6: ['G6', 'g6', '6', 'sau', 'sixth', 'giai_6', 'giai6'],
      G7: ['G7', 'g7', '7', 'bay', 'seventh', 'giai_7', 'giai7'],
      G8: ['G8', 'g8', '8', 'tam', 'eighth', 'giai_8', 'giai8']
    };

    for (const spec of rows) {
      const candidates = keyAliases[spec.key] || [spec.key];
      for (const k of candidates) {
        if (Object.prototype.hasOwnProperty.call(rawPrizes, k) && rawPrizes[k] != null) {
          out[spec.key] = sanitizePrizeArray(rawPrizes[k], spec.digits, spec.count);
          if (out[spec.key].length > 0) break;
        }
      }
    }
    return out;
  }

  function parseMBSpecialCodesText(rawText) {
    const clean = String(rawText || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return [];

    const parenMatch = clean.match(/((?:\d{1,2}[\s,\-]+)+\d{1,2}|\d{1,2})\s*\(\s*([A-Z]{1,4})\s*\)/i);
    if (parenMatch) {
      const nums = parenMatch[1].match(/\d{1,2}/g) || [];
      const suffix = parenMatch[2].toUpperCase();
      if (nums.length > 0) return nums.map(n => `${n}${suffix}`);
    }

    const beforeLinks = clean.split(/xsmb|in vé|in ve/i)[0] || clean;
    const directCodes = beforeLinks.match(/\b\d{1,2}[A-Z]{1,4}\b/gi) || [];
    return directCodes.map(c => c.toUpperCase());
  }

  function normalizeStationEntry(rawEntry, fallbackName, region, ymd) {
    if (!rawEntry || typeof rawEntry !== 'object' || Array.isArray(rawEntry)) return null;
    const rawName =
      rawEntry.code ||
      rawEntry.i ||
      rawEntry.id ||
      rawEntry.station ||
      rawEntry.name ||
      rawEntry.n ||
      rawEntry.province ||
      rawEntry.dai ||
      rawEntry.title ||
      fallbackName ||
      (region === 'MB' ? 'Miền Bắc' : '');

    const prvMappedCode = XSKT_PRV_CODE_MAP[String(rawName || '').trim().toUpperCase()];
    const matched =
      (prvMappedCode ? STATION_MAP.get(prvMappedCode) : null) ||
      resolveStation(rawName, ymd) ||
      (region === 'MB' ? STATION_MAP.get('mien-bac') : null);

    // Tuyệt đối bỏ qua các thuộc tính metadata (như "ps", "state", "r", "d") không phải đài mở thưởng thật
    if (!matched) return null;

    const resolvedRegion = region || matched.region || 'MN';
    if (region && matched.region !== region) return null;

    const prizeContainer =
      rawEntry.prizes ||
      rawEntry.g ||
      rawEntry.pr ||
      rawEntry.results ||
      rawEntry.giai ||
      rawEntry.data ||
      rawEntry;
    const prizes = normalizePrizesObject(prizeContainer, resolvedRegion);

    const dt = parseYMD(ymd);
    const dow = dt ? dt.getUTCDay() : 0;
    const maDBRaw =
      rawEntry.maDB ||
      rawEntry.madb ||
      rawEntry.ma_db ||
      rawEntry.codes ||
      rawEntry.kyHieu ||
      rawEntry.ky_hieu ||
      prizeContainer?.maDB ||
      prizeContainer?.madb ||
      prizeContainer?.ma_db ||
      [];
    const maDB = Array.isArray(maDBRaw)
      ? maDBRaw.map(String).map(s => s.trim()).filter(Boolean)
      : typeof maDBRaw === 'string'
        ? (parseMBSpecialCodesText(maDBRaw).length > 0
            ? parseMBSpecialCodesText(maDBRaw)
            : maDBRaw.split(/[\s,\-|;/]+/).filter(Boolean))
        : [];

    return {
      code: matched.code,
      name: matched.name,
      subtitle: rawEntry.subtitle || (resolvedRegion === 'MB' ? MB_SUBTITLE_BY_DOW[dow] : undefined),
      maDB,
      prizes,
      _region: resolvedRegion
    };
  }

  function normalizeLotteryPayload(raw, targetYmd) {
    const skeleton = createEmptyDaySkeleton(targetYmd);
    if (!raw || typeof raw !== 'object') return skeleton;

    // Nếu payload tổng có trường date rõ ràng khác ngày đang cần (và không chứa từng miền riêng có date riêng) thì bỏ qua
    if (raw.date && /^\d{4}-\d{2}-\d{2}$/.test(String(raw.date)) && String(raw.date) !== targetYmd) {
      return skeleton;
    }

    const root = raw.regions || raw.data || raw.results || raw;

    const regionKeyMap = {
      MN: ['MN', 'mn', 'xsmn', 'XSMN', 'nam', 'mienNam', 'mien_nam', 'mien-nam', 'south'],
      MT: ['MT', 'mt', 'xsmt', 'XSMT', 'trung', 'mienTrung', 'mien_trung', 'mien-trung', 'central'],
      MB: ['MB', 'mb', 'xsmb', 'XSMB', 'bac', 'mienBac', 'mien_bac', 'mien-bac', 'north']
    };

    // Chỉ gộp vào đúng các đài có lịch mở thưởng trong ngày của miền đó (tuyệt đối không push cột lạ như "ps")
    const mergeStationIntoSkeleton = (region, stObj) => {
      if (!stObj) return;
      const list = skeleton.regions[region];
      if (!Array.isArray(list)) return;
      const idx = list.findIndex(item => item.code === stObj.code);
      if (idx < 0) return;

      const existing = list[idx];
      const rows = region === 'MB' ? PRIZE_ROWS_MB : PRIZE_ROWS_MN_MT;
      const mergedPrizes = {};
      for (const spec of rows) {
        const prevArr = Array.isArray(existing.prizes?.[spec.key]) ? existing.prizes[spec.key] : [];
        const nextArr = Array.isArray(stObj.prizes?.[spec.key]) ? stObj.prizes[spec.key] : [];
        mergedPrizes[spec.key] = nextArr.length >= prevArr.length ? nextArr : prevArr;
      }

      list[idx] = {
        ...existing,
        subtitle: stObj.subtitle || existing.subtitle,
        maDB: Array.isArray(stObj.maDB) && stObj.maDB.length > 0 ? stObj.maDB : (existing.maDB || []),
        prizes: mergedPrizes
      };
    };

    let matchedAnyRegionKey = false;
    for (const region of ['MN', 'MT', 'MB']) {
      for (const key of regionKeyMap[region]) {
        const val = root[key];
        if (!val) continue;
        matchedAnyRegionKey = true;

        if (Array.isArray(val)) {
          val.forEach(item => {
            const st = normalizeStationEntry(item, '', region, targetYmd);
            if (st) mergeStationIntoSkeleton(region, st);
          });
        } else if (typeof val === 'object') {
          // Bỏ qua miền có ngày mở thưởng cũ (VD: live.json lúc 17:35 có mb.d = hôm qua)
          const regionDate = val.d || val.date;
          if (regionDate && /^\d{4}-\d{2}-\d{2}$/.test(String(regionDate)) && String(regionDate) !== targetYmd) {
            break;
          }

          if (Array.isArray(val.ps)) {
            val.ps.forEach(item => {
              const st = normalizeStationEntry(item, '', region, targetYmd);
              if (st) mergeStationIntoSkeleton(region, st);
            });
          } else if (Array.isArray(val.stations)) {
            val.stations.forEach(item => {
              const st = normalizeStationEntry(item, '', region, targetYmd);
              if (st) mergeStationIntoSkeleton(region, st);
            });
          } else {
            const looksLikeSingleStation =
              region === 'MB' ||
              val.prizes ||
              val.pr ||
              val.g ||
              val.DB ||
              val.db ||
              val.G1 ||
              val.g1 ||
              val.G7 ||
              val.g7;
            if (looksLikeSingleStation) {
              const st = normalizeStationEntry(val, region === 'MB' ? 'Miền Bắc' : '', region, targetYmd);
              if (st) mergeStationIntoSkeleton(region, st);
            } else {
              Object.entries(val).forEach(([k, v]) => {
                if (!v || typeof v !== 'object' || Array.isArray(v)) return;
                const st = normalizeStationEntry(v, k, region, targetYmd);
                if (st) mergeStationIntoSkeleton(region, st);
              });
            }
          }
        }
        break;
      }
    }

    if (!matchedAnyRegionKey && Array.isArray(root)) {
      root.forEach(item => {
        const guessedRegion = normalizeText(item.region || item.mien || '');
        let reg = null;
        if (guessedRegion.includes('bac') || guessedRegion === 'mb' || guessedRegion === 'xsmb') reg = 'MB';
        else if (guessedRegion.includes('trung') || guessedRegion === 'mt' || guessedRegion === 'xsmt') reg = 'MT';
        else if (guessedRegion.includes('nam') || guessedRegion === 'mn' || guessedRegion === 'xsmn') reg = 'MN';

        const st = normalizeStationEntry(item, '', reg, targetYmd);
        if (st) mergeStationIntoSkeleton(st._region, st);
      });
    }

    return skeleton;
  }

  /**
   * Parse chuỗi kết quả trực tiếp thời gian thực của xskt.com.vn (tttt.xskt.com.vn / njs.xskt.com.vn SSE).
   * Vừa quay xong giải nào (từ G8 -> ĐB với MN/MT; từ G1 -> G7 -> Mã ĐB -> ĐB với MB) là trích xuất ngay giải đó.
   */
  function parseXsktLiveKqxs(rawKqxs, region, targetYmd) {
    const skeleton = createEmptyDaySkeleton(targetYmd);
    const text = String(rawKqxs || '').trim();
    if (!text || text === '0' || text === '-1' || text.startsWith(';')) {
      return skeleton;
    }

    if (region === 'MN' || region === 'MT') {
      const colonIdx = text.indexOf(':');
      if (colonIdx <= 0) return skeleton;

      const rawCodes = text.slice(0, colonIdx).split(',').map(s => s.trim().toUpperCase()).filter(Boolean);
      const stationBlobs = text.slice(colonIdx + 1).split('|');
      const list = skeleton.regions[region];
      const scheduledCodeSet = new Set(list.map(s => s.code));

      // Kiểm tra danh sách mã đài phải khớp các đài mở thưởng của đúng ngày targetYmd
      const mappedCodes = rawCodes.map(c => XSKT_PRV_CODE_MAP[c] || resolveStation(c, targetYmd)?.code || null);
      if (mappedCodes.length === 0 || !mappedCodes.every(c => c && scheduledCodeSet.has(c))) {
        return skeleton;
      }

      const sliceSpecs = [
        { key: 'G8', start: 0, count: 1, digits: 2 },
        { key: 'G7', start: 2, count: 1, digits: 3 },
        { key: 'G6', start: 5, count: 3, digits: 4 },
        { key: 'G5', start: 17, count: 1, digits: 4 },
        { key: 'G4', start: 21, count: 7, digits: 5 },
        { key: 'G3', start: 56, count: 2, digits: 5 },
        { key: 'G2', start: 66, count: 1, digits: 5 },
        { key: 'G1', start: 71, count: 1, digits: 5 },
        { key: 'DB', start: 76, count: 1, digits: 6 }
      ];

      mappedCodes.forEach((stCode, idx) => {
        const targetSt = list.find(s => s.code === stCode);
        if (!targetSt) return;
        const rawDigits = String(stationBlobs[idx] || '').split(';')[0].trim();
        if (!rawDigits) return;

        for (const sp of sliceSpecs) {
          const arr = [];
          for (let k = 0; k < sp.count; k++) {
            const from = sp.start + k * sp.digits;
            const to = from + sp.digits;
            if (rawDigits.length < to) break;
            const seg = rawDigits.slice(from, to);
            if (/^\d+$/.test(seg)) arr.push(seg);
          }
          targetSt.prizes[sp.key] = arr;
        }
      });

      return skeleton;
    }

    if (region === 'MB') {
      let body = text.split(';')[0].trim();
      if (!body || body === '0' || body === '-1') return skeleton;

      const mbSt = skeleton.regions.MB[0];
      if (!mbSt) return skeleton;

      const dashIdx = body.indexOf('-');
      if (dashIdx >= 0) {
        const dbPart = body.slice(dashIdx + 1).trim();
        if (/^\d{5}$/.test(dbPart)) {
          mbSt.prizes.DB = [dbPart];
        }
        body = body.slice(0, dashIdx);
      }

      const mbSliceSpecs = [
        { key: 'G1', start: 0, count: 1, digits: 5 },
        { key: 'G2', start: 5, count: 2, digits: 5 },
        { key: 'G3', start: 15, count: 6, digits: 5 },
        { key: 'G4', start: 45, count: 4, digits: 4 },
        { key: 'G5', start: 61, count: 6, digits: 4 },
        { key: 'G6', start: 85, count: 3, digits: 3 },
        { key: 'G7', start: 94, count: 4, digits: 2 }
      ];

      for (const sp of mbSliceSpecs) {
        const arr = [];
        for (let k = 0; k < sp.count; k++) {
          const from = sp.start + k * sp.digits;
          const to = from + sp.digits;
          if (body.length < to) break;
          const seg = body.slice(from, to);
          if (/^\d+$/.test(seg)) arr.push(seg);
        }
        mbSt.prizes[sp.key] = arr;
      }

      if (body.length > 102) {
        const rawCodes = body.slice(102);
        const parsedCodes = parseMBSpecialCodesText(rawCodes);
        if (parsedCodes.length > 0) {
          mbSt.maDB = parsedCodes;
        }
      }

      return skeleton;
    }

    return skeleton;
  }

  /**
   * Fallback: Parse trực tiếp bảng kết quả chính từ HTML xskt.com.vn trên trình duyệt (chấp nhận cả bảng đang quay dở).
   */
  function parseXsktHtmlClient(html, region, targetYmd) {
    const skeleton = createEmptyDaySkeleton(targetYmd);
    if (!html || typeof DOMParser === 'undefined') return skeleton;
    try {
      const [yyyy, mm, dd] = targetYmd.split('-').map(Number);
      const doc = new DOMParser().parseFromString(html, 'text/html');
      const tableId = region === 'MN' ? 'MN0' : region === 'MT' ? 'MT0' : 'MB0';
      const table = doc.getElementById(tableId) || doc.querySelector(region === 'MB' ? 'table.result' : 'table.tbl-xsmn');
      if (!table) return skeleton;

      const rows = Array.from(table.querySelectorAll('tr'));
      if (rows.length < 8) return skeleton;

      const headerHtml = rows[0].innerHTML || '';
      const dateMatches = [...headerHtml.matchAll(/(\d{1,2})[-/](\d{1,2})[-/](\d{4})/g)];
      if (dateMatches.length > 0) {
        const exactMatch = dateMatches.every(m => Number(m[1]) === dd && Number(m[2]) === mm && Number(m[3]) === yyyy);
        if (!exactMatch) return skeleton;
      } else if (!headerHtml.includes(`${dd}/${mm}`) && !headerHtml.includes(`${dd}-${mm}`)) {
        return skeleton;
      }

      const mapRowKey = txt => {
        const n = normalizeText(txt).replace(/\s+/g, '');
        if (n === 'db' || n === 'gdb' || n === 'giaidb' || n === 'giaidacbiet') return 'DB';
        for (let i = 1; i <= 8; i++) {
          if (n === `g${i}` || n === `giai${i}`) return `G${i}`;
        }
        return null;
      };

      if (region === 'MB') {
        const mbSt = skeleton.regions.MB[0];
        for (let r = 1; r < rows.length; r++) {
          const rowTxt = rows[r].textContent || '';
          if (/Mã\s*ĐB/i.test(rowTxt)) {
            const codes = parseMBSpecialCodesText(rowTxt);
            if (codes.length > 0) mbSt.maDB = codes;
            continue;
          }
          const cells = rows[r].querySelectorAll('th, td');
          if (cells.length < 2) continue;
          const pKey = mapRowKey(cells[0].textContent || cells[0].getAttribute('title') || '');
          const spec = PRIZE_ROWS_MB.find(x => x.key === pKey);
          if (!spec) continue;
          mbSt.prizes[pKey] = sanitizePrizeArray(cells[1].textContent || '', spec.digits, spec.count);
        }
      } else {
        const list = skeleton.regions[region];
        const ths = Array.from(rows[0].querySelectorAll('th, td'));
        const colMap = [];
        ths.forEach((th, idx) => {
          if (idx === 0) return;
          const matched = resolveStation(th.textContent || '', targetYmd);
          if (matched && list.some(s => s.code === matched.code)) {
            colMap.push({ idx, code: matched.code });
          }
        });
        if (colMap.length === 0) return skeleton;

        for (let r = 1; r < rows.length; r++) {
          const cells = rows[r].querySelectorAll('th, td');
          if (cells.length < 2) continue;
          const pKey = mapRowKey(cells[0].textContent || cells[0].getAttribute('title') || '');
          const spec = PRIZE_ROWS_MN_MT.find(x => x.key === pKey);
          if (!spec) continue;
          for (const col of colMap) {
            if (col.idx < cells.length) {
              const targetSt = list.find(s => s.code === col.code);
              if (targetSt) {
                targetSt.prizes[pKey] = sanitizePrizeArray(cells[col.idx].textContent || '', spec.digits, spec.count);
              }
            }
          }
        }
      }
    } catch (_) {}
    return skeleton;
  }

  /**
   * Gộp nhiều nguồn dữ liệu trong cùng 1 ngày (ưu tiên mảng giải có nhiều số hợp lệ nhất, giữ đúng thứ tự đài của lịch ngày).
   */
  function mergeDayDatasets(ymd, ...datasets) {
    const merged = createEmptyDaySkeleton(ymd);
    for (const ds of datasets) {
      if (!ds || !ds.regions) continue;
      for (const region of ['MN', 'MT', 'MB']) {
        const rows = region === 'MB' ? PRIZE_ROWS_MB : PRIZE_ROWS_MN_MT;
        const targetList = merged.regions[region] || [];
        const srcList = ds.regions[region] || [];

        for (const targetSt of targetList) {
          const srcSt = srcList.find(s => s && s.code === targetSt.code);
          if (!srcSt) continue;

          if (srcSt.subtitle && !targetSt.subtitle) {
            targetSt.subtitle = srcSt.subtitle;
          }
          if (Array.isArray(srcSt.maDB) && srcSt.maDB.length > (targetSt.maDB?.length || 0)) {
            targetSt.maDB = [...srcSt.maDB];
          }

          for (const spec of rows) {
            const curArr = Array.isArray(targetSt.prizes[spec.key]) ? targetSt.prizes[spec.key] : [];
            const nextArr = sanitizePrizeArray(srcSt.prizes?.[spec.key], spec.digits, spec.count);
            if (nextArr.length > curArr.length) {
              targetSt.prizes[spec.key] = nextArr;
            }
          }
        }
      }
    }
    return merged;
  }

  function isStationComplete(stationData, region) {
    if (!stationData || !stationData.prizes) return false;
    const rows = region === 'MB' ? PRIZE_ROWS_MB : PRIZE_ROWS_MN_MT;
    const prizesComplete = rows.every(r => Array.isArray(stationData.prizes[r.key]) && stationData.prizes[r.key].length === r.count);
    if (!prizesComplete) return false;
    if (region === 'MB') {
      return Array.isArray(stationData.maDB) && stationData.maDB.length >= 6;
    }
    return true;
  }

  function isRegionComplete(dataset, region, ymd) {
    const scheduled = getScheduledStationsForDate(ymd)[region] || [];
    if (scheduled.length === 0) return false;
    const stations = dataset?.regions?.[region] || [];
    if (stations.length !== scheduled.length) return false;
    return scheduled.every(sch => {
      const stData = stations.find(s => s.code === sch.code);
      return stData && isStationComplete(stData, region);
    });
  }

  function hasAnyDrawnNumber(stationData) {
    if (!stationData || !stationData.prizes) return false;
    return Object.values(stationData.prizes).some(arr => Array.isArray(arr) && arr.length > 0);
  }

  // ============================================================================
  // 6. QUẢN LÝ TRẠNG THÁI LUỒNG 3 BƯỚC, THEME SÁNG/TỐI, POLL LIVE & 32 NGÀY
  // ============================================================================
  const state = {
    selectedDate: '',
    lastKnownTodayYmd: '',
    activeRegion: 'MN',
    selectedStation: null,
    dayDataCache: new Map(),
    liveDataToday: null,
    liveDataDate: '',
    lastSavedLiveDate: '',
    lastSavedLiveDatasetJson: '',
    isLoadingDate: false,
    pollTimerId: null,
    pollInFlight: false,
    sseMap: {},
    clockTimerId: null,
    slotTimerId: null,
    flashTimerId: null,
    lastPollAt: 0,
    lastCheckHighlight: null,
    lastRenderedPhaseKey: ''
  };

  const els = {};

  function cacheDom() {
    els.vnClock = document.getElementById('vnClock');
    els.themeToggleBtn = document.getElementById('themeToggleBtn');
    els.ticketForm = document.getElementById('ticketForm');
    els.step2Box = document.getElementById('step2Box');
    els.noStationAlert = document.getElementById('noStationAlert');
    els.drawDateInput = document.getElementById('drawDateInput');
    els.drawDatePicker = document.getElementById('drawDatePicker');
    els.dateHelperText = document.getElementById('dateHelperText');
    els.ticketNumberInput = document.getElementById('ticketNumberInput');
    els.clearTicketBtn = document.getElementById('clearTicketBtn');
    els.digitCounter = document.getElementById('digitCounter');
    els.ticketLengthHint = document.getElementById('ticketLengthHint');
    els.mbSymbolPanel = document.getElementById('mbSymbolPanel');
    els.mbTickMatch = document.getElementById('mbTickMatch');
    els.mbTickDiff = document.getElementById('mbTickDiff');
    els.mbSymbolInput = document.getElementById('mbSymbolInput');
    els.mbSymbolHint = document.getElementById('mbSymbolHint');
    els.mbSymbolError = document.getElementById('mbSymbolError');
    els.todayStationsChips = document.getElementById('todayStationsChips');
    els.activeStationConfirm = document.getElementById('activeStationConfirm');
    els.confirmStationText = document.getElementById('confirmStationText');
    els.checkBtn = document.getElementById('checkBtn');
    els.stationLockHint = document.getElementById('stationLockHint');
    els.lockReasonText = document.getElementById('lockReasonText');
    els.checkResultSection = document.getElementById('checkResultSection');
    els.resultsDateLabel = document.getElementById('resultsDateLabel');
    els.drawStatusBanner = document.getElementById('drawStatusBanner');
    els.drawStatusText = document.getElementById('drawStatusText');
    els.countdownText = document.getElementById('countdownText');
    els.regionTabs = document.getElementById('regionTabs');
    els.resultTableContainer = document.getElementById('resultTableContainer');
  }

  function applyTheme(theme) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', normalized);
    if (els.themeToggleBtn) {
      const label = normalized === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối';
      els.themeToggleBtn.setAttribute('aria-label', label);
      els.themeToggleBtn.setAttribute('title', label);
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch (_) {}
  }

  function initTheme() {
    let current = 'light';
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        current = saved;
      }
    } catch (_) {}
    applyTheme(current);
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  }

  function syncDatePickerLimits() {
    const vn = getVNNow();
    const minDate = subtractDays(vn.ymd, MAX_DAYS_BACK);
    if (els.drawDatePicker) {
      els.drawDatePicker.max = vn.ymd;
      els.drawDatePicker.min = minDate;
    }
  }

  // --- Ô ngày hiển thị DD/MM/YYYY, giá trị nội bộ vẫn là YYYY-MM-DD ---
  function ymdToDMY(ymd) {
    if (!parseYMD(ymd)) return '';
    const [y, m, d] = ymd.split('-');
    return `${d}/${m}/${y}`;
  }

  function dmyToYmd(text) {
    const m = String(text || '').trim().match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
    if (!m) return null;
    const ymd = `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
    return parseYMD(ymd) ? ymd : null;
  }

  function getSelectedYmd() {
    return dmyToYmd(els.drawDateInput.value) || '';
  }

  // Đặt ngày đang chọn cho cả ô hiển thị và lịch gốc; reload=true thì tải lại dữ liệu ngày đó
  function setSelectedDate(ymd, reload) {
    els.drawDateInput.value = ymdToDMY(ymd);
    if (els.drawDatePicker) els.drawDatePicker.value = ymd;
    if (!reload) return;
    state.selectedDate = ymd;
    state.lastCheckHighlight = null;
    els.checkResultSection.hidden = true;
    loadDateData(ymd);
  }

  function openNativeDatePicker() {
    const picker = els.drawDatePicker;
    if (!picker) return;
    if (typeof picker.showPicker === 'function') {
      try {
        picker.showPicker();
        return;
      } catch (_) {}
    }
    try {
      picker.focus({ preventScroll: true });
    } catch (_) {
      try { picker.focus(); } catch (__) {}
    }
    try {
      picker.click();
    } catch (_) {}
  }

  function getActiveDayDataset(ymd, vnNow) {
    const vn = vnNow || getVNNow();
    if (!parseYMD(ymd)) return createEmptyDaySkeleton(ymd);

    if (ymd === vn.ymd) {
      const liveForToday = state.liveDataDate === ymd ? state.liveDataToday : null;
      const staticForToday = state.dayDataCache.get(ymd) || null;
      return mergeDayDatasets(ymd, liveForToday, staticForToday);
    }

    return state.dayDataCache.get(ymd) || createEmptyDaySkeleton(ymd);
  }

  function isAllRegionsCompleteForToday(ymd, vnNow) {
    const ds = getActiveDayDataset(ymd, vnNow);
    return (
      isRegionComplete(ds, 'MN', ymd) &&
      isRegionComplete(ds, 'MT', ymd) &&
      isRegionComplete(ds, 'MB', ymd)
    );
  }

  function shouldPollToday(vn) {
    if (vn.secOfDay < T_POLL_START) return false;
    if (isAllRegionsCompleteForToday(vn.ymd, vn)) return false;
    if (vn.secOfDay <= T_STOP_POLL) return true;
    // Nếu sau 18:45 tới 19:30 mà MB vẫn chưa đủ giải (quay trễ), tiếp tục poll 5 giây cho tới khi đủ
    if (vn.secOfDay <= 19 * 3600 + 30 * 60) return true;
    return false;
  }

  function getTodayPhase(vn) {
    const poll = shouldPollToday(vn);
    if (vn.secOfDay < T_FIRST_DRAW) {
      return {
        uiState: 'waiting',
        shouldPoll: poll,
        lockCheckBtn: true
      };
    }
    if (poll) {
      return {
        uiState: 'live',
        shouldPoll: true,
        lockCheckBtn: false
      };
    }
    return {
      uiState: 'complete',
      shouldPoll: false,
      lockCheckBtn: false
    };
  }

  /**
   * Trạng thái quay thưởng & đếm ngược riêng theo từng miền (MN: 16:15, MT: 17:15, MB: 18:15).
   * CHỈ báo "Đã có đủ kết quả" (complete) khi TẤT CẢ các đài của miền đó đã có đủ 100% số giải.
   */
  function getRegionDrawPhase(region, ymd, vnNow) {
    const vn = vnNow || getVNNow();
    const regKey = REGION_META[region] ? region : 'MN';
    const regMeta = REGION_META[regKey];

    if (!parseYMD(ymd)) {
      return { uiState: 'invalid', regMeta, remainSec: 0 };
    }

    const age = diffDays(ymd, vn.ymd);
    if (age >= RETENTION_DAYS) {
      return { uiState: 'expired', regMeta, remainSec: 0 };
    }
    if (age < 0) {
      return { uiState: 'waiting', regMeta, remainSec: 0 };
    }

    const dataset = getActiveDayDataset(ymd, vn);
    const stations = dataset?.regions?.[regKey] || [];
    const anyDrawn = stations.some(hasAnyDrawnNumber);
    const allComplete = isRegionComplete(dataset, regKey, ymd);

    // Đã có đủ tất cả các giải của toàn bộ các đài thuộc miền đó
    if (allComplete) {
      return {
        uiState: 'complete',
        regMeta,
        remainSec: 0
      };
    }

    // Ngày quá khứ nhưng dữ liệu chưa tải xong hoặc thiếu
    if (ymd !== vn.ymd) {
      return {
        uiState: state.isLoadingDate ? 'loading' : (anyDrawn ? 'live' : 'pending'),
        regMeta,
        remainSec: 0
      };
    }

    // Ngày hôm nay: trước giờ mở thưởng của miền đó và chưa có số nào quay ra
    if (vn.secOfDay < regMeta.startSec && !anyDrawn) {
      return {
        uiState: 'waiting',
        regMeta,
        remainSec: regMeta.startSec - vn.secOfDay
      };
    }

    // Trong khung đang quay thưởng (hoặc đã có một phần kết quả mà chưa đủ hết giải)
    if (anyDrawn || vn.secOfDay <= regMeta.endSec + 2700) {
      return {
        uiState: 'live',
        regMeta,
        remainSec: 0
      };
    }

    return {
      uiState: state.isLoadingDate ? 'loading' : 'pending',
      regMeta,
      remainSec: 0
    };
  }

  function saveLiveCacheToStorage() {
    try {
      const ymd = state.liveDataDate;
      const dataset = state.liveDataToday;
      if (!parseYMD(ymd) || !dataset || !dataset.regions) return false;

      const hasAnyNumber = ['MN', 'MT', 'MB'].some(reg =>
        Array.isArray(dataset.regions[reg]) && dataset.regions[reg].some(hasAnyDrawnNumber)
      );
      if (!hasAnyNumber) return false;

      const datasetJson = JSON.stringify(dataset);
      if (state.lastSavedLiveDate === ymd && state.lastSavedLiveDatasetJson === datasetJson) {
        return false;
      }

      const payload = JSON.stringify({
        savedAt: new Date().toISOString(),
        dataset
      });
      localStorage.setItem(`${LIVE_CACHE_KEY_PREFIX}${ymd}`, payload);
      state.lastSavedLiveDate = ymd;
      state.lastSavedLiveDatasetJson = datasetJson;
      return true;
    } catch (_) {
      return false;
    }
  }

  function loadLiveCacheFromStorage(ymd) {
    try {
      if (!parseYMD(ymd)) return null;
      const raw = localStorage.getItem(`${LIVE_CACHE_KEY_PREFIX}${ymd}`);
      if (!raw) return null;

      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.dataset || typeof parsed.dataset !== 'object') {
        return null;
      }
      if (parsed.dataset.date && String(parsed.dataset.date) !== ymd) {
        return null;
      }

      const normalized = mergeDayDatasets(ymd, normalizeLotteryPayload(parsed.dataset, ymd));
      const hasAnyNumber = ['MN', 'MT', 'MB'].some(reg =>
        Array.isArray(normalized.regions[reg]) && normalized.regions[reg].some(hasAnyDrawnNumber)
      );
      if (!hasAnyNumber) return null;

      return normalized;
    } catch (_) {
      return null;
    }
  }

  function pruneOldLiveCacheFromStorage(todayYmd) {
    try {
      if (!parseYMD(todayYmd)) return;
      const keepKey = `${LIVE_CACHE_KEY_PREFIX}${todayYmd}`;
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(LIVE_CACHE_KEY_PREFIX) && k !== keepKey) {
          keysToRemove.push(k);
        }
      }
      for (const k of keysToRemove) {
        localStorage.removeItem(k);
      }
    } catch (_) {}
  }

  function ensureTodayLiveDataLoaded(todayYmd) {
    if (!parseYMD(todayYmd)) return;
    if (!state.liveDataToday || state.liveDataDate !== todayYmd) {
      const cached = loadLiveCacheFromStorage(todayYmd);
      if (cached) {
        state.liveDataDate = todayYmd;
        state.liveDataToday = cached;
        state.lastSavedLiveDate = todayYmd;
        state.lastSavedLiveDatasetJson = JSON.stringify(cached);
      }
    }
  }

  function applyIncomingLiveDataset(ymd, partialDataset) {
    if (!partialDataset) return;
    ensureTodayLiveDataLoaded(ymd);
    if (state.liveDataDate !== ymd || !state.liveDataToday) {
      state.liveDataDate = ymd;
      state.liveDataToday = createEmptyDaySkeleton(ymd);
    }
    state.liveDataToday = mergeDayDatasets(ymd, partialDataset, state.liveDataToday);
    saveLiveCacheToStorage();
  }

  async function fetchXsktLiveRegionHttp(region, vn) {
    const startGate = REGION_META[region].startSec - 5 * 60; // chỉ hỏi từ 5 phút trước giờ quay của miền đó
    if (vn.secOfDay < startGate) return null;

    const baseUrl = XSKT_LIVE_HTTP[region];
    if (!baseUrl) return null;

    try {
      const sep = baseUrl.includes('?') ? '&' : '?';
      const res = await fetch(`${baseUrl}${sep}rr=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return null;
      const json = await res.json();
      if (!json || typeof json.kqxs !== 'string') return null;
      return parseXsktLiveKqxs(json.kqxs, region, vn.ymd);
    } catch (_) {
      return null;
    }
  }

  async function fetchXsktDirectHtmlFallback(region, vn) {
    if (vn.secOfDay < REGION_META[region].startSec) return null;
    const url = XSKT_DIRECT_HTML[region];
    if (!url) return null;
    try {
      const res = await fetch(`${url}?_t=${Date.now()}`, { cache: 'no-store' });
      if (!res.ok) return null;
      const html = await res.text();
      return parseXsktHtmlClient(html, region, vn.ymd);
    } catch (_) {
      return null;
    }
  }

  async function fetchLiveApiJson(vn) {
    try {
      const url = `${LIVE_API_URL}${LIVE_API_URL.includes('?') ? '&' : '?'}_t=${Date.now()}`;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) return null;
      const json = await res.json();
      return normalizeLotteryPayload(json, vn.ymd);
    } catch (_) {
      return null;
    }
  }

  /**
   * Poll trực tiếp mỗi 5 giây đồng thời từ xskt.com.vn (endpoint live tttt) và https://api.383.im/lottery/live.json.
   * Nếu cả 2 chưa trả số trong giờ đang quay thì fallback thêm fetch HTML trực tiếp từ xskt.com.vn.
   */
  async function fetchLiveApiOnce() {
    if (state.pollInFlight) return state.liveDataToday;
    state.pollInFlight = true;
    const vn = getVNNow();

    try {
      ensureTodayLiveDataLoaded(vn.ymd);
      if (state.liveDataDate !== vn.ymd || !state.liveDataToday) {
        state.liveDataDate = vn.ymd;
        state.liveDataToday = createEmptyDaySkeleton(vn.ymd);
      }

      const curDs = getActiveDayDataset(vn.ymd, vn);
      const needMN = vn.secOfDay >= REGION_META.MN.startSec - 300 && !isRegionComplete(curDs, 'MN', vn.ymd);
      const needMT = vn.secOfDay >= REGION_META.MT.startSec - 300 && !isRegionComplete(curDs, 'MT', vn.ymd);
      const needMB = vn.secOfDay >= REGION_META.MB.startSec - 300 && !isRegionComplete(curDs, 'MB', vn.ymd);

      const [xsktMN, xsktMT, xsktMB, api383] = await Promise.all([
        needMN ? fetchXsktLiveRegionHttp('MN', vn) : Promise.resolve(null),
        needMT ? fetchXsktLiveRegionHttp('MT', vn) : Promise.resolve(null),
        needMB ? fetchXsktLiveRegionHttp('MB', vn) : Promise.resolve(null),
        fetchLiveApiJson(vn)
      ]);

      // Ưu tiên xskt.com.vn trước, sau đó gộp bổ sung từ api.383.im
      state.liveDataToday = mergeDayDatasets(vn.ymd, xsktMN, xsktMT, xsktMB, api383, state.liveDataToday);
      saveLiveCacheToStorage();

      // Nếu tới giờ quay của miền nào mà cả endpoint live lẫn API live đều chưa có số nào, thử thêm HTML trực tiếp xskt.com.vn
      const fallbackTasks = [];
      for (const reg of ['MN', 'MT', 'MB']) {
        const regSts = state.liveDataToday?.regions?.[reg] || [];
        const hasAny = regSts.some(hasAnyDrawnNumber);
        if (!hasAny && vn.secOfDay >= REGION_META[reg].startSec && vn.secOfDay <= REGION_META[reg].endSec + 1800) {
          fallbackTasks.push(fetchXsktDirectHtmlFallback(reg, vn));
        }
      }
      if (fallbackTasks.length > 0) {
        const htmlResults = await Promise.all(fallbackTasks);
        state.liveDataToday = mergeDayDatasets(vn.ymd, ...htmlResults, state.liveDataToday);
        saveLiveCacheToStorage();
      }

      state.lastPollAt = Date.now();
      if (state.selectedDate === vn.ymd) {
        renderBoard();
      }
      return state.liveDataToday;
    } finally {
      state.pollInFlight = false;
    }
  }

  /**
   * Kết nối thêm luồng SSE thời gian thực (njs.xskt.com.vn) cho miền đang trong khung quay trực tiếp
   * để nhận từng giải tức thì (< 1 giây) song song với vòng poll 5 giây.
   */
  function syncLiveSseConnections(vn) {
    if (typeof EventSource === 'undefined') return;
    const isViewingToday = state.selectedDate === vn.ymd;

    for (const reg of ['MN', 'MT', 'MB']) {
      const meta = REGION_META[reg];
      const curDs = getActiveDayDataset(vn.ymd, vn);
      const shouldConnect =
        isViewingToday &&
        vn.secOfDay >= meta.startSec - 180 &&
        vn.secOfDay <= meta.endSec + 900 &&
        !isRegionComplete(curDs, reg, vn.ymd);

      if (shouldConnect && !state.sseMap[reg]) {
        try {
          const es = new EventSource(XSKT_LIVE_SSE[reg]);
          const onPayload = evt => {
            try {
              const nowVn = getVNNow();
              if (nowVn.secOfDay < meta.startSec - 180) return;
              const data = JSON.parse(evt.data);
              if (data && typeof data.kqxs === 'string') {
                const parsed = parseXsktLiveKqxs(data.kqxs, reg, nowVn.ymd);
                applyIncomingLiveDataset(nowVn.ymd, parsed);
                if (state.selectedDate === nowVn.ymd) {
                  renderBoard();
                }
              }
            } catch (_) {}
          };
          es.addEventListener('init', onPayload);
          es.addEventListener('update', onPayload);
          es.onerror = () => {
            try { es.close(); } catch (_) {}
            delete state.sseMap[reg];
          };
          state.sseMap[reg] = es;
        } catch (_) {}
      } else if (!shouldConnect && state.sseMap[reg]) {
        try { state.sseMap[reg].close(); } catch (_) {}
        delete state.sseMap[reg];
      }
    }
  }

  function closeAllLiveSse() {
    for (const reg of Object.keys(state.sseMap)) {
      try { state.sseMap[reg].close(); } catch (_) {}
      delete state.sseMap[reg];
    }
  }

  function startLivePolling() {
    const vn = getVNNow();
    syncLiveSseConnections(vn);
    if (state.pollTimerId !== null) return;
    fetchLiveApiOnce();
    state.pollTimerId = window.setInterval(() => {
      const nowVn = getVNNow();
      syncLiveSseConnections(nowVn);
      if (state.selectedDate !== nowVn.ymd || !shouldPollToday(nowVn)) {
        stopLivePolling();
        if (state.selectedDate === nowVn.ymd) {
          fetchStaticDateJson(nowVn.ymd, true).then(() => renderBoard());
        }
        return;
      }
      fetchLiveApiOnce();
    }, POLL_INTERVAL_MS);
  }

  function stopLivePolling() {
    if (state.pollTimerId !== null) {
      window.clearInterval(state.pollTimerId);
      state.pollTimerId = null;
    }
    closeAllLiveSse();
  }

  async function fetchStaticDateJson(ymd, bypassCache = false) {
    if (!bypassCache && state.dayDataCache.has(ymd)) {
      return state.dayDataCache.get(ymd);
    }
    try {
      const qs = bypassCache ? `?_t=${Date.now()}` : '';
      const res = await fetch(`data/${ymd}.json${qs}`, { cache: bypassCache ? 'no-store' : 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const raw = await res.json();
      const normalized = normalizeLotteryPayload(raw, ymd);
      state.dayDataCache.set(ymd, normalized);
      return normalized;
    } catch (_) {
      return null;
    }
  }

  /**
   * Không tự chọn sẵn đài khi mới truy cập trang hoặc khi đổi ngày — người dùng tự chọn tay ở Bước 2.
   */
  function syncSelectedStationForDate() {
    applySelectedStation(null, false);
  }

  async function loadDateData(ymd) {
    const vn = getVNNow();
    const age = diffDays(ymd, vn.ymd);

    if (els.noStationAlert) els.noStationAlert.hidden = true;
    syncSelectedStationForDate(ymd);

    if (age >= RETENTION_DAYS) {
      stopLivePolling();
      renderDateHelper(ymd, vn);
      renderExpiredMessage();
      renderBoard();
      return;
    }

    renderDateHelper(ymd, vn);

    if (ymd === vn.ymd) {
      ensureTodayLiveDataLoaded(ymd);

      // Trước 16:00 hôm nay: chưa tới khung quay miền nào -> hiển thị bảng trống + đếm ngược theo miền
      if (vn.secOfDay < T_POLL_START) {
        stopLivePolling();
        renderBoard();
        return;
      }

      state.isLoadingDate = true;
      renderBoard();

      // Từ 16:00 trở đi: tải song song cả file data/YYYY-MM-DD.json (nếu có) và nguồn trực tiếp xskt + api live
      const staticPromise = fetchStaticDateJson(ymd, true);
      const livePromise = fetchLiveApiOnce();
      await Promise.allSettled([staticPromise, livePromise]);
      state.isLoadingDate = false;

      if (shouldPollToday(getVNNow())) {
        startLivePolling();
      } else {
        stopLivePolling();
      }

      renderBoard();
      return;
    }

    stopLivePolling();
    state.isLoadingDate = true;
    renderBoard();
    await fetchStaticDateJson(ymd, false);
    state.isLoadingDate = false;
    renderBoard();
  }

  // ============================================================================
  // 7. RENDER GIAO DIỆN ĐỒNG HỒ, BƯỚC 2 CHỌN ĐÀI, XÁC NHẬN ĐÀI & BẢNG KẾT QUẢ
  // ============================================================================
  function renderClockAndLiveState() {
    const vn = getVNNow();

    // Tự động chuyển sang ngày mới lúc 00:00 nửa đêm nếu người dùng đang ở ngày "hôm nay" cũ
    if (state.lastKnownTodayYmd && state.lastKnownTodayYmd !== vn.ymd) {
      const wasOnPrevToday = state.selectedDate === state.lastKnownTodayYmd;
      state.lastKnownTodayYmd = vn.ymd;
      state.liveDataToday = null;
      state.liveDataDate = '';
      state.lastSavedLiveDate = '';
      state.lastSavedLiveDatasetJson = '';
      pruneOldLiveCacheFromStorage(vn.ymd);
      syncDatePickerLimits();
      if (wasOnPrevToday) {
        setSelectedDate(vn.ymd, true);
        return;
      }
    } else if (!state.lastKnownTodayYmd) {
      state.lastKnownTodayYmd = vn.ymd;
      syncDatePickerLimits();
    }

    const hh = String(vn.hour).padStart(2, '0');
    const mm = String(vn.minute).padStart(2, '0');
    const ss = String(vn.second).padStart(2, '0');
    els.vnClock.textContent = `${hh}:${mm}:${ss} • ${vn.day}/${vn.month}/${vn.year}`;

    if (state.selectedDate === vn.ymd) {
      const wantPoll = shouldPollToday(vn);
      if (wantPoll && state.pollTimerId === null) {
        startLivePolling();
      } else if (!wantPoll && state.pollTimerId !== null) {
        stopLivePolling();
        fetchStaticDateJson(vn.ymd, true).then(() => renderBoard());
      } else if (wantPoll) {
        syncLiveSseConnections(vn);
      }

      const activeReg = state.activeRegion || 'MN';
      const regPhase = getRegionDrawPhase(activeReg, state.selectedDate, vn);
      const nextPhaseKey = `${state.selectedDate}:${activeReg}:${regPhase.uiState}`;
      if (state.lastRenderedPhaseKey && state.lastRenderedPhaseKey !== nextPhaseKey) {
        renderBoard();
      } else {
        updateStatusAndButtonLock(vn);
      }
    }

    const checkCdEl =
      els.checkResultSection && !els.checkResultSection.hidden
        ? els.checkResultSection.querySelector('[data-check-countdown]')
        : null;
    if (checkCdEl) {
      const cdReg = checkCdEl.getAttribute('data-check-countdown');
      const cdDate = checkCdEl.getAttribute('data-check-date');
      if (cdDate === vn.ymd && REGION_META[cdReg]) {
        const rem = Math.max(0, REGION_META[cdReg].startSec - vn.secOfDay);
        checkCdEl.textContent = formatCountdown(rem);
      }
    }
  }

  /**
   * Đồng bộ dòng xác nhận đài đang dò & trạng thái mở/mờ nút KIỂM TRA
   */
  function syncCheckButtonStationState(vnNow) {
    const vn = vnNow || getVNNow();
    const ymd = state.selectedDate;
    const hasStation = !!state.selectedStation;
    const checkReg = hasStation ? state.selectedStation.region : (state.activeRegion || 'MN');
    const checkRegMeta = REGION_META[checkReg] || REGION_META.MN;
    const isTimeLocked = hasStation && ymd === vn.ymd && vn.secOfDay < checkRegMeta.startSec;

    // Dòng xác nhận ngay trên nút KIỂM TRA: "Bạn đang dò đài: Đồng Nai - 25/11/2026"
    if (hasStation && parseYMD(ymd)) {
      els.confirmStationText.textContent = `${state.selectedStation.name} - ${formatShortDate(ymd)}`;
      els.activeStationConfirm.hidden = false;
    } else {
      els.activeStationConfirm.hidden = true;
    }

    // Luôn giữ nút không bị disabled cứng để nhấn Enter hoặc bấm nút đều hiển thị thông báo rõ ràng
    els.checkBtn.disabled = false;

    if (isTimeLocked) {
      const lockCdStr = formatCountdown(checkRegMeta.startSec - vn.secOfDay);
      els.lockReasonText.textContent = `Chưa quay thưởng — ${checkRegMeta.name} mở lúc ${checkRegMeta.timeLabel} (còn ${lockCdStr})`;
      els.lockReasonText.hidden = false;
    } else {
      els.lockReasonText.hidden = true;
    }

    // Khi chưa chọn đài: hiện dòng lưu ý chọn đài ở Bước 2.
    // Nút KIỂM TRA bị khóa (is-station-locked + aria-disabled) khi chưa chọn đài hoặc chưa nhập đủ số / mã ký hiệu MB.
    els.stationLockHint.hidden = hasStation;

    const isReadyToCheck = hasStation && isCheckInputComplete();
    if (!isReadyToCheck) {
      els.checkBtn.classList.add('is-station-locked');
      els.checkBtn.setAttribute('aria-disabled', 'true');
    } else {
      els.checkBtn.classList.remove('is-station-locked');
      els.checkBtn.setAttribute('aria-disabled', 'false');
      if (
        els.checkResultSection &&
        !els.checkResultSection.hidden &&
        els.checkResultSection.querySelector('.result-box.is-error') &&
        !els.checkResultSection.querySelector('[data-check-countdown]')
      ) {
        els.checkResultSection.hidden = true;
      }
    }
  }

  function updateStatusAndButtonLock(vnNow) {
    const vn = vnNow || getVNNow();
    const ymd = state.selectedDate;
    const activeReg = state.activeRegion || 'MN';
    const regPhase = getRegionDrawPhase(activeReg, ymd, vn);
    const { regMeta } = regPhase;

    els.resultsDateLabel.textContent = parseYMD(ymd) ? formatDisplayDate(ymd) : 'Chưa chọn ngày hợp lệ';
    syncCheckButtonStationState(vn);

    if (regPhase.uiState === 'expired') {
      els.drawStatusBanner.setAttribute('data-state', 'expired');
      els.drawStatusText.textContent = 'Vé đã quá 30 ngày, hết hạn lĩnh thưởng';
      els.countdownText.hidden = true;
      return;
    }

    if (regPhase.uiState === 'waiting') {
      const cdStr = formatCountdown(regPhase.remainSec);
      const countdownMsg = `Đếm ngược tới giờ mở thưởng ${regMeta.name} (${regMeta.timeLabel}): ${cdStr}`;
      els.drawStatusBanner.setAttribute('data-state', 'waiting');
      els.drawStatusText.textContent = 'Chưa quay thưởng';
      els.countdownText.textContent = countdownMsg;
      els.countdownText.hidden = false;

      const inlineCd = els.resultTableContainer.querySelector('[data-inline-countdown]');
      if (inlineCd) {
        inlineCd.textContent = countdownMsg;
      }
      return;
    }

    if (regPhase.uiState === 'live') {
      els.drawStatusBanner.setAttribute('data-state', 'live');
      els.drawStatusText.textContent = `Đang quay trực tiếp ${regMeta.name}`;
      els.countdownText.textContent = `Mở thưởng ${regMeta.timeLabel} • Cập nhật trực tiếp 5 giây/lần`;
      els.countdownText.hidden = false;
      return;
    }

    if (regPhase.uiState === 'loading') {
      els.drawStatusBanner.setAttribute('data-state', 'waiting');
      els.drawStatusText.textContent = `Đang tải kết quả ${regMeta.name}...`;
      els.countdownText.hidden = true;
      return;
    }

    if (regPhase.uiState === 'pending' || regPhase.uiState === 'invalid') {
      els.drawStatusBanner.setAttribute('data-state', 'waiting');
      els.drawStatusText.textContent = `Đang chờ cập nhật kết quả ${regMeta.name}`;
      els.countdownText.textContent = `Khung mở thưởng ${regMeta.name}: ${regMeta.timeLabel}`;
      els.countdownText.hidden = false;
      return;
    }

    els.drawStatusBanner.setAttribute('data-state', 'complete');
    els.drawStatusText.textContent = 'Đã có đủ kết quả';
    els.countdownText.hidden = true;
  }

  function renderDateHelper(ymd, vnNow) {
    const vn = vnNow || getVNNow();
    if (!parseYMD(ymd)) {
      els.dateHelperText.textContent = 'Vui lòng chọn ngày hợp lệ';
      return;
    }
    const age = diffDays(ymd, vn.ymd);
    if (age === 0) {
      els.dateHelperText.textContent = `${formatDisplayDate(ymd)} (Hôm nay - Giờ VN)`;
    } else if (age > 0 && age <= MAX_DAYS_BACK) {
      els.dateHelperText.textContent = `${formatDisplayDate(ymd)} (Cách đây ${age} ngày)`;
    } else if (age >= RETENTION_DAYS) {
      els.dateHelperText.textContent = 'Vé đã quá 30 ngày, hết hạn lĩnh thưởng';
    } else {
      els.dateHelperText.textContent = 'Ngày mở thưởng chưa diễn ra';
    }
  }

  function renderStationChips(ymd) {
    if (!parseYMD(ymd)) {
      els.todayStationsChips.innerHTML = '';
      return;
    }
    const scheduled = getScheduledStationsForDate(ymd);
    const allForDate = [...scheduled.MN, ...scheduled.MT, ...scheduled.MB];

    els.todayStationsChips.innerHTML = allForDate
      .map(st => {
        const isSelected = state.selectedStation?.code === st.code;
        const checkMark = isSelected ? '<span class="chip-check-icon" aria-hidden="true">✓</span>' : '';
        return `<button type="button" aria-pressed="${isSelected ? 'true' : 'false'}" title="${isSelected ? 'Đang chọn (nhấn lại nếu muốn bỏ chọn)' : 'Nhấn để chọn đài ' + escapeHtml(st.name)}" class="station-chip${isSelected ? ' is-selected' : ''}" data-station-code="${escapeHtml(st.code)}">${checkMark}<span>${escapeHtml(st.name)}</span></button>`;
      })
      .join('');
  }

  function applySelectedStation(station, shouldRenderBoard = true) {
    state.selectedStation = station || null;

    if (station) {
      if (els.noStationAlert) els.noStationAlert.hidden = true;
      const regMeta = REGION_META[station.region];
      const reqDigits = regMeta.ticketDigits;
      els.ticketNumberInput.maxLength = reqDigits;
      els.ticketNumberInput.placeholder =
        reqDigits === 5 ? 'Nhập 5 chữ số (VD: 29520)' : 'Nhập 6 chữ số (VD: 290520)';
      els.ticketLengthHint.textContent =
        reqDigits === 5
          ? 'Vé số Miền Bắc gồm 5 chữ số (00000 - 99999)'
          : `Vé số ${regMeta.name} gồm 6 chữ số (000000 - 999999)`;

      if (els.ticketNumberInput.value.length > reqDigits) {
        els.ticketNumberInput.value = els.ticketNumberInput.value.slice(0, reqDigits);
      }

      els.mbSymbolPanel.hidden = station.region !== 'MB';
      if (station.region === 'MB') {
        syncMbSymbolValidationUI();
      } else {
        resetMbSymbolInputs();
      }

      if (state.activeRegion !== station.region) {
        state.activeRegion = station.region;
        if (shouldRenderBoard) renderBoard();
      }
    } else {
      els.ticketNumberInput.maxLength = 6;
      els.ticketNumberInput.placeholder = 'Nhập 6 chữ số (VD: 290520)';
      els.mbSymbolPanel.hidden = true;
      resetMbSymbolInputs();
      els.ticketLengthHint.textContent = 'Vui lòng chọn đài ở Bước 2 trước khi kiểm tra (6 số cho Nam/Trung, 5 số cho Bắc)';
    }

    updateTicketDigitCounter();
    renderStationChips(state.selectedDate);
    syncCheckButtonStationState();
  }

  function getMbTickChoice() {
    if (els.mbTickMatch && els.mbTickMatch.checked) return 'match';
    if (els.mbTickDiff && els.mbTickDiff.checked) return 'diff';
    return '';
  }

  function syncMbTickPillClasses() {
    if (els.mbTickMatch) {
      const pill = els.mbTickMatch.closest('.radio-pill');
      if (pill) pill.classList.toggle('is-checked', els.mbTickMatch.checked);
    }
    if (els.mbTickDiff) {
      const pill = els.mbTickDiff.closest('.radio-pill');
      if (pill) pill.classList.toggle('is-checked', els.mbTickDiff.checked);
    }
  }

  function resetMbSymbolInputs() {
    if (els.mbTickMatch) els.mbTickMatch.checked = false;
    if (els.mbTickDiff) els.mbTickDiff.checked = false;
    if (els.mbSymbolInput) {
      els.mbSymbolInput.value = '';
      els.mbSymbolInput.disabled = false;
    }
    syncMbSymbolValidationUI();
  }

  function isValidMbSymbolCode(rawVal) {
    const trimmed = String(rawVal || '').trim().toUpperCase();
    if (!trimmed) return true;
    return MB_SYMBOL_REGEX.test(trimmed);
  }

  function isMbSymbolReady() {
    if (getMbTickChoice()) return true;
    const raw = String(els.mbSymbolInput?.value || '').trim().toUpperCase();
    return raw.length > 0 && MB_SYMBOL_REGEX.test(raw);
  }

  function isCheckInputComplete() {
    const station = state.selectedStation;
    if (!station) return false;
    const reqDigits = REGION_META[station.region].ticketDigits;
    const cleaned = String(els.ticketNumberInput?.value || '').replace(/\D+/g, '');
    if (cleaned.length !== reqDigits) return false;
    if (station.region === 'MB' && !isMbSymbolReady()) return false;
    return true;
  }

  function syncMbSymbolValidationUI() {
    syncMbTickPillClasses();
    if (!els.mbSymbolInput) return true;
    const hasTick = Boolean(getMbTickChoice());
    if (hasTick && els.mbSymbolInput.value !== '') {
      els.mbSymbolInput.value = '';
    }
    // Khong khoa o nhap khi tick — o nhap luon mo; bam vao o nhap se tu bo tick (xem focus listener).
    els.mbSymbolInput.disabled = false;


    const raw = String(els.mbSymbolInput.value || '').trim().toUpperCase();
    const valid = hasTick ? true : isValidMbSymbolCode(raw);
    els.mbSymbolInput.classList.toggle('is-invalid', !valid);
    els.mbSymbolInput.setAttribute('aria-invalid', valid ? 'false' : 'true');
    if (els.mbSymbolError) {
      els.mbSymbolError.hidden = valid;
    }
    if (els.mbSymbolHint) {
      els.mbSymbolHint.hidden = hasTick || raw.length > 0;
    }
    return valid;
  }

  function updateTicketDigitCounter() {
    const reqDigits = state.selectedStation ? REGION_META[state.selectedStation.region].ticketDigits : 6;
    const cleaned = els.ticketNumberInput.value.replace(/\D+/g, '').slice(0, reqDigits);
    if (els.ticketNumberInput.value !== cleaned) {
      els.ticketNumberInput.value = cleaned;
    }
    els.digitCounter.textContent = `${cleaned.length}/${reqDigits} số`;
    els.digitCounter.classList.toggle('is-complete', cleaned.length === reqDigits);
    els.clearTicketBtn.hidden = cleaned.length === 0;
    syncCheckButtonStationState();
  }

  /**
   * Cuộn lên khung Bước 2, hiện thông báo đỏ và làm khung Bước 2 nhấp nháy nhẹ 1 lần
   */
  function alertAndFocusStep2() {
    if (els.noStationAlert) {
      els.noStationAlert.textContent = 'Bạn chưa chọn đài, vui lòng chọn đài trước!';
      els.noStationAlert.hidden = false;
    }

    renderValidationMessage('Chưa chọn đài mở thưởng', '<strong>Bạn chưa chọn đài, vui lòng chọn đài trước!</strong>');

    if (els.step2Box) {
      els.step2Box.scrollIntoView({ behavior: 'smooth', block: 'center' });
      els.step2Box.classList.remove('is-flashing');
      // Reflow để animation luôn chạy lại mượt mà mỗi lần nhắc
      void els.step2Box.offsetWidth;
      els.step2Box.classList.add('is-flashing');

      if (state.flashTimerId) window.clearTimeout(state.flashTimerId);
      state.flashTimerId = window.setTimeout(() => {
        els.step2Box.classList.remove('is-flashing');
      }, 900);
    }
  }

  function focusWithoutScroll(el) {
    if (!el || typeof el.focus !== 'function') return;
    try {
      el.focus({ preventScroll: true });
    } catch (_) {
      el.focus();
    }
  }

  let errorViewportSyncCleanup = null;

  function isDesktopViewport() {
    const w = window.innerWidth || document.documentElement.clientWidth || 0;
    if (w <= 768) return false;
    const isCoarseOnly =
      window.matchMedia &&
      window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (isCoarseOnly && w <= 1024) return false;
    return true;
  }

  /**
   * Trên máy tính: cuộn trang (smooth) để che Bước 1 (ô chọn ngày) và hiển thị từ Bước 2 trở đi
   */
  function scrollToStep2OnDesktop() {
    if (!els.step2Box) return;
    if (typeof errorViewportSyncCleanup === 'function') {
      errorViewportSyncCleanup();
      errorViewportSyncCleanup = null;
    }
    const topMargin = 14;
    const step2TopDoc = window.scrollY + els.step2Box.getBoundingClientRect().top;
    const targetTop = Math.max(0, Math.round(step2TopDoc - topMargin));
    window.scrollTo({ top: targetTop, behavior: 'smooth' });
  }

  function computeMobileErrorScrollTop(errEl, companionEl) {
    const vv = window.visualViewport;
    const visibleH = vv && vv.height > 0 ? vv.height : window.innerHeight;
    const vvOffsetTop = vv ? vv.offsetTop : 0;

    const errRect = errEl.getBoundingClientRect();
    const errTopInVisible = errRect.top - vvOffsetTop;
    let targetErrTop = Math.max(8, (visibleH - errRect.height) / 2);

    // Nếu vùng nhìn thấy đủ chứa đồng thời cả ô nhập Bước 3 lẫn hộp lỗi (như MN/MT trên điện thoại),
    // giữ ô nhập Bước 3 nằm trọn trong khung nhìn phía trên để người dùng gõ ngay và tránh trình duyệt tự giật cuộn,
    // đồng thời hộp lỗi vẫn nằm gọn ở khoảng giữa phía trên bàn phím.
    if (companionEl && !companionEl.hidden) {
      const compRect = companionEl.getBoundingClientRect();
      const spanHeight = errRect.bottom - compRect.top;
      const topPad = 10;
      const bottomPad = 12;

      if (spanHeight > 0 && spanHeight <= visibleH - (topPad + bottomPad)) {
        const offsetCompToErr = errRect.top - compRect.top;
        const minErrTopForCompanion = topPad + offsetCompToErr;
        const maxErrTopAboveKeyboard = visibleH - bottomPad - errRect.height;
        if (targetErrTop < minErrTopForCompanion) {
          targetErrTop = Math.min(minErrTopForCompanion, maxErrTopAboveKeyboard);
        }
      }
    }

    const deltaY = errTopInVisible - targetErrTop;
    return Math.max(0, Math.round(window.scrollY + deltaY));
  }

  /**
   * Trên điện thoại: cuộn trang sao cho hộp lỗi đỏ nằm ở khoảng giữa vùng nhìn thấy (phía trên bàn phím ảo)
   */
  function scrollErrorBoxOnMobile(companionEl) {
    if (!els.checkResultSection || els.checkResultSection.hidden) return;
    const errEl = els.checkResultSection.querySelector('.result-box') || els.checkResultSection;

    if (typeof errorViewportSyncCleanup === 'function') {
      errorViewportSyncCleanup();
      errorViewportSyncCleanup = null;
    }

    const performScroll = () => {
      if (!els.checkResultSection || els.checkResultSection.hidden) return;
      const targetTop = computeMobileErrorScrollTop(errEl, companionEl);
      if (Math.abs(window.scrollY - targetTop) > 3) {
        window.scrollTo({ top: targetTop, behavior: 'auto' });
      }
    };

    window.requestAnimationFrame(performScroll);
    window.setTimeout(performScroll, 80);

    const t1 = window.setTimeout(performScroll, 140);
    const t2 = window.setTimeout(performScroll, 320);
    let rafId = null;

    const onViewportChange = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(performScroll);
    };

    const cancelOnUserGesture = () => {
      if (errorViewportSyncCleanup) {
        errorViewportSyncCleanup();
      }
    };

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', onViewportChange);
    }
    window.addEventListener('touchmove', cancelOnUserGesture, { passive: true });
    window.addEventListener('wheel', cancelOnUserGesture, { passive: true });

    const timerDone = window.setTimeout(() => {
      if (errorViewportSyncCleanup) {
        errorViewportSyncCleanup();
      }
    }, 520);

    errorViewportSyncCleanup = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(timerDone);
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', onViewportChange);
      }
      window.removeEventListener('touchmove', cancelOnUserGesture);
      window.removeEventListener('wheel', cancelOnUserGesture);
      errorViewportSyncCleanup = null;
    };
  }

  function randomDigitString(digits) {
    let out = '';
    for (let i = 0; i < digits; i++) {
      out += Math.floor(Math.random() * 10);
    }
    return out;
  }

  function randomMaDBCode() {
    const num = Math.floor(Math.random() * 14) + 1;
    const c1 = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    const c2 = String.fromCharCode(65 + Math.floor(Math.random() * 26));
    return `${num}${c1}${c2}`;
  }

  function stopSlotRoll() {
    if (state.slotTimerId !== null) {
      window.clearInterval(state.slotTimerId);
      state.slotTimerId = null;
    }
  }

  function syncSlotRoll() {
    stopSlotRoll();
    if (prefersReducedMotion() || !els.resultTableContainer) return;

    const nodes = els.resultTableContainer.querySelectorAll('[data-slot-digits], [data-slot-madb]');
    if (!nodes || nodes.length === 0) return;

    const slotItems = [];
    nodes.forEach(el => {
      if (el.getAttribute('data-slot-madb')) {
        slotItems.push({ el, type: 'madb', digits: 0 });
      } else {
        const digits = Number(el.getAttribute('data-slot-digits')) || 0;
        if (digits > 0) {
          slotItems.push({ el, type: 'digits', digits });
        }
      }
    });
    if (slotItems.length === 0) return;

    state.slotTimerId = window.setInterval(() => {
      if (prefersReducedMotion()) {
        stopSlotRoll();
        return;
      }
      for (let i = 0; i < slotItems.length; i++) {
        const item = slotItems[i];
        item.el.textContent = item.type === 'madb' ? randomMaDBCode() : randomDigitString(item.digits);
      }
    }, SLOT_INTERVAL_MS);
  }

  function renderBoard() {
    stopSlotRoll();
    const vn = getVNNow();
    const ymd = state.selectedDate;
    updateStatusAndButtonLock(vn);

    els.regionTabs.querySelectorAll('.region-tab').forEach(btn => {
      const isAct = btn.getAttribute('data-region') === state.activeRegion;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    const age = diffDays(ymd, vn.ymd);
    if (!parseYMD(ymd) || age >= RETENTION_DAYS || age < 0) {
      const msg = age >= RETENTION_DAYS
        ? 'Vé đã quá 30 ngày, hết hạn lĩnh thưởng'
        : 'Chưa có dữ liệu cho ngày đã chọn';
      els.resultTableContainer.innerHTML = `
        <div class="empty-draw-notice">
          <h3>${escapeHtml(msg)}</h3>
          <p>Chỉ lưu trữ và đối chiếu kết quả từ hôm nay lùi lại 31 ngày.</p>
        </div>
      `;
      return;
    }

    const isToday = ymd === vn.ymd;
    const region = state.activeRegion || 'MN';
    const regPhase = getRegionDrawPhase(region, ymd, vn);
    const { regMeta } = regPhase;
    state.lastRenderedPhaseKey = `${ymd}:${region}:${regPhase.uiState}`;

    const dataset = getActiveDayDataset(ymd);
    const stations = dataset.regions[region] || [];
    const rowsSpec = region === 'MB' ? PRIZE_ROWS_MB : PRIZE_ROWS_MN_MT;

    const isRegionWaiting = isToday && regPhase.uiState === 'waiting';

    let topNoticeHtml = '';
    if (isRegionWaiting) {
      const cdStr = formatCountdown(regPhase.remainSec);
      topNoticeHtml = `
        <div class="empty-draw-notice">
          <h3>Chưa quay thưởng</h3>
          <p data-inline-countdown>Đếm ngược tới giờ mở thưởng ${escapeHtml(regMeta.name)} (${escapeHtml(regMeta.timeLabel)}): ${escapeHtml(cdStr)}</p>
        </div>
      `;
    }

    const colCountClass =
      region === 'MB'
        ? ''
        : stations.length >= 4
          ? ' cols-4'
          : stations.length === 3
            ? ' cols-3'
            : stations.length === 2
              ? ' cols-2'
              : '';
    const regionTableClass = region === 'MB' ? ' mb-table' : region === 'MT' ? ' mt-table' : ' mn-table';

    const theadCols = stations
      .map(st => {
        const isCheckedStation =
          state.lastCheckHighlight &&
          state.lastCheckHighlight.date === ymd &&
          state.lastCheckHighlight.stationCode === st.code;
        const sub = st.subtitle ? `<span class="station-th-sub">(${escapeHtml(st.subtitle)})</span>` : '';
        return `<th scope="col" class="${isCheckedStation ? 'is-checked-station' : ''}">${escapeHtml(st.name)}${sub}</th>`;
      })
      .join('');

    let maDbRowHtml = '';
    if (region === 'MB') {
      const mbSt = stations[0];
      const codes = !isRegionWaiting && Array.isArray(mbSt?.maDB) ? mbSt.maDB : [];
      let codeContent = `<span class="prize-empty">—</span>`;
      if (codes.length > 0) {
        const chipHtmlList = codes.map(c => `<span class="ma-db-chip">${escapeHtml(c)}</span>`);
        if (isToday && regPhase.uiState === 'live' && codes.length < 6) {
          if (prefersReducedMotion()) {
            chipHtmlList.push(`<span class="prize-drawing">Đang quay...</span>`);
          } else {
            for (let m = codes.length; m < 6; m++) {
              chipHtmlList.push(
                `<span class="ma-db-chip" data-slot-madb="1" aria-label="Đang quay Mã ĐB">${randomMaDBCode()}</span>`
              );
            }
          }
        }
        codeContent = `<div class="ma-db-list">${chipHtmlList.join('')}</div>`;
      } else if (isToday && regPhase.uiState === 'live') {
        if (prefersReducedMotion()) {
          codeContent = `<span class="prize-drawing">Đang quay...</span>`;
        } else {
          const rollingChips = Array.from(
            { length: 6 },
            () => `<span class="ma-db-chip" data-slot-madb="1" aria-label="Đang quay Mã ĐB">${randomMaDBCode()}</span>`
          ).join('');
          codeContent = `<div class="ma-db-list">${rollingChips}</div>`;
        }
      }
      maDbRowHtml = `
        <tr class="row-madb">
          <th scope="row" class="prize-label-cell">Mã ĐB</th>
          <td>${codeContent}</td>
        </tr>
      `;
    }

      const tbodyRows = rowsSpec
      .map(spec => {
        const rowClass =
          spec.key === 'DB'
            ? 'row-db'
            : spec.key === 'G8'
              ? 'row-g8'
              : spec.key === 'G7'
                ? 'row-g7'
                : spec.key === 'G6'
                  ? 'row-g6'
                  : spec.key === 'G4'
                    ? 'row-g4'
                    : '';
        const tds = stations
          .map(st => {
            const isCheckedStation =
              state.lastCheckHighlight &&
              state.lastCheckHighlight.date === ymd &&
              state.lastCheckHighlight.stationCode === st.code;
            const tdClass = isCheckedStation ? ' class="is-checked-station"' : '';

            if (isRegionWaiting) {
              return `<td${tdClass}><span class="prize-empty">—</span></td>`;
            }

            const drawnArr = Array.isArray(st.prizes?.[spec.key]) ? st.prizes[spec.key] : [];
            const missingCount = Math.max(0, spec.count - drawnArr.length);
            const hitSet = isCheckedStation ? state.lastCheckHighlight.hitNumbersByPrize?.[spec.key] : null;

            const renderedNums = drawnArr.map(num => {
              const isHit = hitSet && hitSet.has(num);
              return `<span class="prize-num${isHit ? ' is-hit' : ''}">${escapeHtml(num)}</span>`;
            });

            if (isToday && regPhase.uiState === 'live' && missingCount > 0) {
              if (prefersReducedMotion()) {
                renderedNums.push(`<span class="prize-drawing">Đang quay...</span>`);
              } else {
                for (let m = 0; m < missingCount; m++) {
                  renderedNums.push(
                    `<span class="prize-num is-rolling" data-slot-digits="${spec.digits}" aria-label="Đang quay ${spec.digits} chữ số">${randomDigitString(spec.digits)}</span>`
                  );
                }
              }
            } else if (renderedNums.length === 0) {
              return `<td${tdClass}><span class="prize-empty">—</span></td>`;
            }

            return `<td${tdClass}><div class="prize-numbers">${renderedNums.join('')}</div></td>`;
          })
          .join('');

        const rowHtml = `
          <tr class="${rowClass}">
            <th scope="row" class="prize-label-cell">${escapeHtml(spec.label)}</th>
            ${tds}
          </tr>
        `;
        return spec.key === 'DB' && region === 'MB' ? rowHtml + maDbRowHtml : rowHtml;
      })
      .join('');

    els.resultTableContainer.innerHTML = `
      ${topNoticeHtml}
      <table class="lottery-table${colCountClass}${regionTableClass}">
        <thead>
          <tr>
            <th scope="col" class="col-prize">Giải</th>
            ${theadCols}
          </tr>
        </thead>
        <tbody>
          ${tbodyRows}
        </tbody>
      </table>
    `;

    syncSlotRoll();
  }

  // ============================================================================
  // 8. XỬ LÝ NÚT "KIỂM TRA" VÀ HIỂN THỊ KẾT QUẢ DÒ VÉ
  // ============================================================================
  let confettiLoadPromise = null;

  function prefersReducedMotion() {
    try {
      return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch (_) {
      return false;
    }
  }

  function ensureConfettiLoaded() {
    if (typeof window.confetti === 'function') {
      return Promise.resolve(window.confetti);
    }
    if (confettiLoadPromise) {
      return confettiLoadPromise;
    }
    confettiLoadPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = CONFETTI_CDN_URL;
      script.async = true;
      script.onload = () => {
        if (typeof window.confetti === 'function') {
          resolve(window.confetti);
        } else {
          confettiLoadPromise = null;
          reject(new Error('canvas-confetti unavailable'));
        }
      };
      script.onerror = () => {
        confettiLoadPromise = null;
        reject(new Error('Failed to load canvas-confetti'));
      };
      (document.head || document.documentElement).appendChild(script);
    });
    return confettiLoadPromise;
  }

  function triggerWinConfetti() {
    if (prefersReducedMotion()) return;

    const getWinBoxOrigins = () => {
      try {
        const vw = Number(window.innerWidth) || 0;
        const vh = Number(window.innerHeight) || 0;
        const boxEl =
          (els.checkResultSection && els.checkResultSection.querySelector('.win-total-block')) ||
          document.querySelector('.win-total-block') ||
          (els.checkResultSection && els.checkResultSection.querySelector('.result-box.is-win'));
        if (boxEl && typeof boxEl.getBoundingClientRect === 'function' && vw > 0 && vh > 0) {
          const rect = boxEl.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < vh) {
            const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
            return {
              leftX: clamp(rect.left / vw, 0.02, 0.98),
              rightX: clamp(rect.right / vw, 0.02, 0.98),
              centerY: clamp((rect.top + rect.height / 2) / vh, 0.05, 0.95)
            };
          }
        }
      } catch (_) {}
      return { leftX: 0.1, rightX: 0.9, centerY: 0.5 };
    };

    ensureConfettiLoaded()
      .then(confettiFn => {
        if (prefersReducedMotion() || typeof confettiFn !== 'function') return;
        const isMobile = typeof window.innerWidth === 'number' && window.innerWidth < 600;
        const mainParticles = isMobile ? 36 : 72;
        const sideParticles = isMobile ? 30 : 60;
        const boxParticles = isMobile ? 30 : 60;
        const baseOpts = {
          ticks: 300,
          scalar: isMobile ? 1.12 : 1.2,
          disableForReducedMotion: true,
          zIndex: 999
        };

        // 1 chu kỳ: 5 đợt chính + 2 pháo góc dưới + 2 pháo từ 2 đầu ô đỏ kết quả (~600 hạt PC / ~300 hạt mobile)
        const mainBursts = [
          { delay: 0, x: 0.1, y: 0.56, spread: 125, startVelocity: isMobile ? 45 : 47 },
          { delay: 200, x: 0.3, y: 0.52, spread: 132, startVelocity: isMobile ? 46 : 49 },
          { delay: 400, x: 0.5, y: 0.48, spread: 140, startVelocity: isMobile ? 48 : 50 },
          { delay: 600, x: 0.7, y: 0.52, spread: 132, startVelocity: isMobile ? 46 : 49 },
          { delay: 800, x: 0.9, y: 0.56, spread: 125, startVelocity: isMobile ? 45 : 47 }
        ];

        // Lặp tổng cộng 3 chu kỳ giống hệt nhau: 0ms, 1500ms, 3000ms (cho phép chồng nhiều lần bấm không giới hạn)
        const cycleOffsets = [0, 1500, 3000];
        cycleOffsets.forEach(cycleDelay => {
          mainBursts.forEach(b => {
            window.setTimeout(() => {
              if (prefersReducedMotion()) return;
              confettiFn({
                ...baseOpts,
                particleCount: mainParticles,
                spread: b.spread,
                startVelocity: b.startVelocity,
                origin: { x: b.x, y: b.y }
              });
            }, cycleDelay + b.delay);
          });

          // 2 pháo phụ từ 2 góc dưới màn hình bắn chéo vào giữa
          window.setTimeout(() => {
            if (prefersReducedMotion()) return;
            confettiFn({
              ...baseOpts,
              particleCount: sideParticles,
              angle: 60,
              spread: 75,
              startVelocity: isMobile ? 46 : 50,
              origin: { x: 0, y: 0.9 }
            });
            confettiFn({
              ...baseOpts,
              particleCount: sideParticles,
              angle: 120,
              spread: 75,
              startVelocity: isMobile ? 46 : 50,
              origin: { x: 1, y: 0.9 }
            });
          }, cycleDelay + 250);

          // 2 đợt bắn từ 2 đầu trái/phải của hộp đỏ "Tổng tiền thưởng cộng dồn" chéo vào giữa
          window.setTimeout(() => {
            if (prefersReducedMotion()) return;
            const pos = getWinBoxOrigins();
            confettiFn({
              ...baseOpts,
              particleCount: boxParticles,
              angle: 60,
              spread: 70,
              startVelocity: isMobile ? 45 : 48,
              origin: { x: pos.leftX, y: pos.centerY }
            });
            confettiFn({
              ...baseOpts,
              particleCount: boxParticles,
              angle: 120,
              spread: 70,
              startVelocity: isMobile ? 45 : 48,
              origin: { x: pos.rightX, y: pos.centerY }
            });
          }, cycleDelay + 500);
        });
      })
      .catch(() => {});
  }

  function buildClaimDeadlineInfo(drawYmd, todayYmd) {
    const deadlineYmd = subtractDays(drawYmd, -CLAIM_DEADLINE_DAYS);
    const deadlineDisplay = formatDisplayDate(deadlineYmd);
    const elapsedDays = diffDays(drawYmd, todayYmd);
    const daysLeft = CLAIM_DEADLINE_DAYS - elapsedDays;
    const isUrgent = daysLeft <= CLAIM_URGENT_DAYS;

    let html = '';
    if (daysLeft > 0) {
      html = `Hạn chót lĩnh thưởng: <strong>${escapeHtml(deadlineDisplay)}</strong> (còn <strong>${daysLeft} ngày</strong>) — vui lòng đi đổi thưởng sớm`;
    } else if (daysLeft === 0) {
      html = `Hạn chót lĩnh thưởng: <strong>${escapeHtml(deadlineDisplay)}</strong> — <strong>Hôm nay là ngày cuối cùng để lĩnh thưởng</strong>, hãy đi đổi thưởng ngay!`;
    } else {
      html = `Hạn chót lĩnh thưởng: <strong>${escapeHtml(deadlineDisplay)}</strong> — <strong>Đã quá hạn 30 ngày lĩnh thưởng</strong>`;
    }

    return {
      deadlineYmd,
      deadlineDisplay,
      daysLeft,
      isUrgent,
      html
    };
  }

  function renderExpiredMessage() {
    els.checkResultSection.hidden = false;
    els.checkResultSection.innerHTML = `
      <div class="result-box is-expired">
        <div class="result-headline">
          <span class="result-badge">Hết hạn lĩnh thưởng</span>
        </div>
        <p class="result-ticket-summary"><strong>Vé đã quá 30 ngày, hết hạn lĩnh thưởng</strong></p>
        <p class="result-note">Theo quy định Xổ số Kiến thiết, vé trúng thưởng chỉ có giá trị lĩnh thưởng trong vòng 30 ngày kể từ ngày mở thưởng.</p>
      </div>
    `;
  }

  function renderValidationMessage(title, detailHtml) {
    els.checkResultSection.hidden = false;
    els.checkResultSection.innerHTML = `
      <div class="result-box is-error">
        <div class="result-headline">
          <span class="result-badge">${escapeHtml(title)}</span>
        </div>
        <div class="result-ticket-summary">${detailHtml}</div>
      </div>
    `;
  }

  async function handleFormSubmit(evt) {
    evt.preventDefault();

    const vn = getVNNow();
    const ymd = getSelectedYmd();

    if (!parseYMD(ymd)) {
      renderValidationMessage('Ngày không hợp lệ', 'Vui lòng chọn ngày mở thưởng hợp lệ ở Bước 1.');
      return;
    }

    const age = diffDays(ymd, vn.ymd);
    if (age >= RETENTION_DAYS) {
      renderExpiredMessage();
      renderBoard();
      return;
    }

    if (age < 0) {
      renderValidationMessage('Chưa đến ngày mở thưởng', 'Chỉ được chọn từ ngày hôm nay lùi lại tối đa 31 ngày.');
      return;
    }

    // Nếu người dùng chưa chọn đài: báo đỏ, cuộn lên Bước 2 ở giữa màn hình và nhấp nháy nhẹ 1 lần
    const station = state.selectedStation;
    if (!station) {
      alertAndFocusStep2();
      return;
    }

    const regMeta = REGION_META[station.region];
    const reqDigits = regMeta.ticketDigits;
    const ticket = els.ticketNumberInput.value.replace(/\D+/g, '');
    const onDesktop = isDesktopViewport();

    if (ticket.length !== reqDigits) {
      renderValidationMessage(
        'SỐ VÉ CHƯA ĐỦ CHỮ SỐ',
        `Đài <strong>${escapeHtml(station.name)}</strong> (${escapeHtml(regMeta.name)}) yêu cầu nhập đúng <strong>${reqDigits} chữ số</strong> ở Bước 3.`
      );
      if (onDesktop) {
        focusWithoutScroll(els.ticketNumberInput);
        scrollToStep2OnDesktop();
      } else {
        focusWithoutScroll(els.ticketNumberInput);
  els.checkResultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    if (station.region === 'MB') {
      if (els.mbSymbolInput && !syncMbSymbolValidationUI()) {
        renderValidationMessage(
          'MÃ KÝ HIỆU VÉ MIỀN BẮC KHÔNG HỢP LỆ',
          'Mã ký hiệu vé Miền Bắc chỉ nhận đúng định dạng <strong>1–2 chữ số + 2 chữ cái in hoa</strong> (ví dụ: <strong>12MA</strong>, <strong>7MA</strong>, <strong>15KR</strong>). Vui lòng sửa lại hoặc xóa trống ô mã trước khi dò.'
        );
        if (onDesktop) {
          focusWithoutScroll(els.mbSymbolInput);
          scrollToStep2OnDesktop();
        } else {
          focusWithoutScroll(els.mbSymbolInput);
              els.checkResultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }

      if (!isMbSymbolReady()) {
        renderValidationMessage(
          'CHƯA CHỌN MÃ KÝ HIỆU',
          "Bạn chưa tick ô mã ký hiệu hoặc nhập mã ký hiệu. Vui lòng tick ô <strong>'Trùng mã ký hiệu'</strong> hoặc <strong>'Khác mã ký hiệu'</strong>, hoặc nhập mã ký hiệu để tính tiền thưởng."
        );
        if (onDesktop) {
          scrollToStep2OnDesktop();
        } else {
          els.checkResultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
      }
    }

    if (ymd === vn.ymd && vn.secOfDay < regMeta.startSec) {
      const remainSec = Math.max(0, regMeta.startSec - vn.secOfDay);
      const cdStr = formatCountdown(remainSec);
      renderValidationMessage(
        'Chưa quay thưởng',
        `<strong>Chưa quay thưởng — ${escapeHtml(regMeta.name)} mở lúc ${escapeHtml(regMeta.timeLabel)}</strong><br>Đếm ngược tới giờ mở thưởng đài <strong>${escapeHtml(station.name)}</strong>: <strong data-check-countdown="${escapeHtml(station.region)}" data-check-date="${escapeHtml(ymd)}">${escapeHtml(cdStr)}</strong>`
      );
      if (onDesktop) {
        scrollToStep2OnDesktop();
      } else {
        els.checkResultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }

    if (ymd !== vn.ymd && !state.dayDataCache.has(ymd)) {
      await fetchStaticDateJson(ymd);
    }

    const dataset = getActiveDayDataset(ymd);
    const regionStations = dataset.regions[station.region] || [];
    const stationData = regionStations.find(s => s.code === station.code);

    if (!stationData) {
      const scheduled = getScheduledStationsForDate(ymd);
      const listNames = [...scheduled.MN, ...scheduled.MT, ...scheduled.MB].map(s => s.name).join(', ');
      renderValidationMessage(
        'Đài không mở thưởng ngày này',
        `Đài <strong>${escapeHtml(station.name)}</strong> không có lịch quay vào <strong>${escapeHtml(formatDisplayDate(ymd))}</strong>.<br>Các đài mở thưởng ngày này: <strong>${escapeHtml(listNames)}</strong>.`
      );
      if (onDesktop) {
        scrollToStep2OnDesktop();
      } else {
        els.checkResultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }

    if (!hasAnyDrawnNumber(stationData)) {
      renderValidationMessage(
        'Chưa có kết quả đài này',
        `Đài <strong>${escapeHtml(station.name)}</strong> ngày <strong>${escapeHtml(formatShortDate(ymd))}</strong> chưa có kết quả mở thưởng (giờ quay ${escapeHtml(regMeta.name)}: <strong>${escapeHtml(regMeta.timeLabel)}</strong>).`
      );
      if (onDesktop) {
        scrollToStep2OnDesktop();
      } else {
        els.checkResultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }

    const mbOptions = {
      symbolTick: getMbTickChoice(),
      symbolCode: els.mbSymbolInput ? els.mbSymbolInput.value : ''
    };

    const result = evaluateTicket(ticket, stationData, station.region, mbOptions);
    const isComplete = isStationComplete(stationData, station.region);

    state.lastCheckHighlight = {
      date: ymd,
      stationCode: station.code,
      hitNumbersByPrize: result.hitNumbersByPrize
    };
    state.activeRegion = station.region;
    renderBoard();

    const isLiveDrawingNow =
      ymd === vn.ymd &&
      vn.secOfDay >= regMeta.startSec &&
      shouldPollToday(vn);
    const partialNote = !isComplete
      ? (isLiveDrawingNow
          ? `<p class="result-note"><strong>Lưu ý:</strong> Đài ${escapeHtml(station.name)} đang quay trực tiếp, một số giải chưa quay xong. Kết quả đang được cập nhật trực tiếp mỗi 5 giây.</p>`
          : `<p class="result-note"><strong>Lưu ý:</strong> Kết quả ngày này chưa đầy đủ, vui lòng thử lại sau.</p>`)
      : '';

    if (result.isWin) {
      const claimInfo = buildClaimDeadlineInfo(ymd, vn.ymd);
      const claimDeadlineHtml = `<span class="claim-deadline-note${claimInfo.isUrgent ? ' is-urgent' : ''}">${claimInfo.html}</span>`;

      const itemsHtml = result.wins
        .map(w => `
          <li>
            <div>
              <div class="win-prize-name">${escapeHtml(w.prizeName)}</div>
              <div class="win-prize-detail">${escapeHtml(w.ruleDesc)}</div>
            </div>
            <div class="win-prize-money">+${escapeHtml(formatCurrencyVND(w.amount))}</div>
          </li>
        `)
        .join('');

      els.checkResultSection.hidden = false;
      els.checkResultSection.innerHTML = `
        <div class="result-box is-win">
          <div class="result-headline">
            <span class="result-badge">Chúc mừng trúng thưởng (${result.wins.length} giải)</span>
            ${claimDeadlineHtml}
          </div>
          <p class="result-ticket-summary">
            Vé số <span class="ticket-pill-num">${escapeHtml(ticket)}</span> • Đài <strong>${escapeHtml(station.name)}</strong> • Ngày <strong>${escapeHtml(formatShortDate(ymd))}</strong>
          </p>
          <div class="win-total-block">
            <span class="win-total-label">Tổng tiền thưởng cộng dồn:</span>
            <span class="win-total-amount">${escapeHtml(formatCurrencyVND(result.totalAmount))}</span>
            <span class="win-total-words">Bằng chữ: ${escapeHtml(formatVietnameseMoneyWords(result.totalAmount))}</span>
          </div>
          <ul class="win-breakdown">
            ${itemsHtml}
          </ul>
          ${partialNote}
          <p class="result-note">Các con số trúng thưởng đã được đánh dấu nổi bật trong bảng kết quả bên dưới.</p>
        </div>
      `;

      if (!state.skipNextConfetti) {
        triggerWinConfetti();
      }
      state.skipNextConfetti = false;
    } else {
      state.skipNextConfetti = false;
      els.checkResultSection.hidden = false;
      els.checkResultSection.innerHTML = `
        <div class="result-box is-lose">
          <div class="result-headline">
            <span class="result-badge">Chưa trúng thưởng</span>
          </div>
          <p class="result-ticket-summary">
            Rất tiếc, vé số <span class="ticket-pill-num">${escapeHtml(ticket)}</span> đài <strong>${escapeHtml(station.name)}</strong> mở thưởng ngày <strong>${escapeHtml(formatShortDate(ymd))}</strong> chưa trúng giải nào.
          </p>
          ${partialNote || '<p class="result-note">Chúc bạn may mắn trong kỳ mở thưởng tiếp theo!</p>'}
        </div>
      `;
    }

    if (onDesktop) {
      scrollToStep2OnDesktop();
    } else {
      els.checkResultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  // ============================================================================
  // 9. KHỞI TẠO SỰ KIỆN & CHẠY ỨNG DỤNG
  // ============================================================================
  function bindEvents() {
    if (els.themeToggleBtn) {
      els.themeToggleBtn.addEventListener('click', toggleTheme);
    }

    // Bước 1: Chọn ngày trên lịch -> điền DD/MM/YYYY, tự đổi danh sách đài và chọn sẵn đài đầu tiên
    els.drawDatePicker.addEventListener('change', () => {
      const ymd = els.drawDatePicker.value;
      if (!parseYMD(ymd)) {
        setSelectedDate(state.selectedDate, false);
        return;
      }
      setSelectedDate(ymd, true);
    });

    // Bấm vào ô ngày -> mở bảng lịch của trình duyệt (ô đã khóa gõ tay bằng readonly)
    els.drawDateInput.addEventListener('click', openNativeDatePicker);

    // Bước 2: Bấm chọn đài (hoặc nhấn lại vào đài đang chọn để bỏ chọn)
    els.todayStationsChips.addEventListener('click', evt => {
      const chip = evt.target.closest('[data-station-code]');
      if (!chip) return;
      const code = chip.getAttribute('data-station-code');
      const st = STATION_MAP.get(code);
      if (!st) return;

      state.lastCheckHighlight = null;
      els.checkResultSection.hidden = true;
      els.ticketNumberInput.value = '';
      resetMbSymbolInputs();

      if (state.selectedStation && state.selectedStation.code === st.code) {
        // Bỏ chọn đài hiện tại -> nút KIỂM TRA tự mờ đi & hiện dòng nhắc chọn đài ở Bước 2
        applySelectedStation(null, false);
      } else {
        applySelectedStation(st, true);
        els.ticketNumberInput.focus();
      }
    });

    // Bước 3: Ô nhập số vé chỉ nhận chữ số 0-9
    els.ticketNumberInput.addEventListener('beforeinput', evt => {
      if (evt.data && /\D/.test(evt.data)) {
        evt.preventDefault();
      }
    });

    els.ticketNumberInput.addEventListener('input', () => {
      updateTicketDigitCounter();
    });

    const submitFormOnEnter = evt => {
      if (evt.key === 'Enter') {
        evt.preventDefault();
        if (typeof els.ticketForm.requestSubmit === 'function') {
          els.ticketForm.requestSubmit();
        } else {
          handleFormSubmit(evt);
        }
      }
    };

    els.ticketNumberInput.addEventListener('keydown', submitFormOnEnter);

    const clearDisplayedWinLoseIfAny = () => {
      if (
        els.checkResultSection &&
        !els.checkResultSection.hidden &&
        els.checkResultSection.querySelector('.result-box.is-win, .result-box.is-lose')
      ) {
        els.checkResultSection.hidden = true;
        state.lastCheckHighlight = null;
        renderBoard();
      }
    };

    if (els.checkBtn) {
      els.checkBtn.addEventListener('mousedown', evt => {
        if (
          !isDesktopViewport() &&
          els.checkBtn.classList.contains('is-station-locked') &&
          state.selectedStation &&
          document.activeElement === els.ticketNumberInput
        ) {
          evt.preventDefault();
        }
      });
    }

    if (els.mbSymbolInput) {
      els.mbSymbolInput.addEventListener('input', () => {
        const pos = els.mbSymbolInput.selectionStart;
        const up = els.mbSymbolInput.value.toUpperCase().slice(0, 4);
        if (els.mbSymbolInput.value !== up) {
          els.mbSymbolInput.value = up;
          try {
            els.mbSymbolInput.setSelectionRange(pos, pos);
          } catch (_) {}
        }
        if (els.mbSymbolInput.value.length > 0) {
          if (els.mbTickMatch) els.mbTickMatch.checked = false;
          if (els.mbTickDiff) els.mbTickDiff.checked = false;
          els.mbSymbolInput.disabled = false;
        }
        syncMbSymbolValidationUI();
        syncCheckButtonStationState();
        clearDisplayedWinLoseIfAny();
      });
      els.mbSymbolInput.addEventListener('keydown', submitFormOnEnter);
      // Bam vao o nhap ma thi bo tick ca 2 o (de chi dung cach nhap ma).
      els.mbSymbolInput.addEventListener('focus', () => {
        if (els.mbTickMatch) els.mbTickMatch.checked = false;
        if (els.mbTickDiff) els.mbTickDiff.checked = false;
        syncMbSymbolValidationUI();
        syncCheckButtonStationState();
      });
    }

    els.clearTicketBtn.addEventListener('click', () => {
      els.ticketNumberInput.value = '';
      updateTicketDigitCounter();
      clearDisplayedWinLoseIfAny();
      els.ticketNumberInput.focus();
    });

    const handleMbTickChange = changedEl => {
      if (changedEl && changedEl.checked) {
        if (changedEl === els.mbTickMatch && els.mbTickDiff) {
          els.mbTickDiff.checked = false;
        } else if (changedEl === els.mbTickDiff && els.mbTickMatch) {
          els.mbTickMatch.checked = false;
        }
        if (els.mbSymbolInput) {
          els.mbSymbolInput.value = '';
          els.mbSymbolInput.disabled = false;
        }
      } else if (els.mbSymbolInput && !getMbTickChoice()) {
        els.mbSymbolInput.disabled = false;
      }

      syncMbSymbolValidationUI();
      syncCheckButtonStationState();
      clearDisplayedWinLoseIfAny();
    };

    if (els.mbTickMatch) {
      els.mbTickMatch.addEventListener('change', () => handleMbTickChange(els.mbTickMatch));
    }
    if (els.mbTickDiff) {
      els.mbTickDiff.addEventListener('change', () => handleMbTickChange(els.mbTickDiff));
    }

    els.regionTabs.addEventListener('click', evt => {
      const tabBtn = evt.target.closest('[data-region]');
      if (!tabBtn) return;
      const reg = tabBtn.getAttribute('data-region');
      if (reg && reg !== state.activeRegion) {
        state.activeRegion = reg;
        renderBoard();
      }
    });

    els.ticketForm.addEventListener('submit', handleFormSubmit);
  }

  function init() {
    cacheDom();
    initTheme();
    if (!els.ticketForm) return;

    const vn = getVNNow();
    state.lastKnownTodayYmd = vn.ymd;
    pruneOldLiveCacheFromStorage(vn.ymd);
    ensureTodayLiveDataLoaded(vn.ymd);
    syncDatePickerLimits();

    state.selectedDate = vn.ymd;
    setSelectedDate(vn.ymd, false);

    bindEvents();
    renderClockAndLiveState();
    loadDateData(vn.ymd);

    state.clockTimerId = window.setInterval(renderClockAndLiveState, 1000);
  }

  window.DoVeSoApp = {
    STATIONS,
    REGION_META,
    POLL_INTERVAL_MS,
    SLOT_INTERVAL_MS,
    normalizeText,
    resolveStation,
    evaluateTicket,
    normalizeLotteryPayload,
    parseXsktLiveKqxs,
    parseXsktHtmlClient,
    mergeDayDatasets,
    saveLiveCacheToStorage,
    loadLiveCacheFromStorage,
    isStationComplete,
    isRegionComplete,
    isValidMbSymbolCode,
    getVNNow,
    getRegionDrawPhase,
    buildClaimDeadlineInfo,
    triggerWinConfetti,
    diffDays,
    subtractDays
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

// Nut Lien he noi goc phai duoi: bam mo/ dong bang lien he
(function () {
  var widget = document.getElementById('contactWidget');
  var btn = document.getElementById('contactButton');
  var panel = document.getElementById('contactPanel');
  if (!widget || !btn || !panel) return;
  btn.addEventListener('click', function () {
    var open = widget.classList.toggle('open');
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', function (e) {
    if (!widget.contains(e.target) && widget.classList.contains('open')) {
      widget.classList.remove('open');
      panel.hidden = true;
      btn.setAttribute('aria-expanded', 'false');
    }
  });
})();
// Firebase visitor counter: Online + Tong truy cap (Realtime Database)
(function(){
  try{
    var el=document.getElementById('visitorCounter');
    if(!el)return;
    if(typeof firebase==='undefined'){el.style.display='none';return;}
    var firebaseConfig={apiKey:'AIzaSyBtd8CaT1w_VBo3M9ivQZpioiuBeXJbv3Y',authDomain:'dovesonhanh.firebaseapp.com',databaseURL:'https://dovesonhanh-default-rtdb.asia-southeast1.firebasedatabase.app',projectId:'dovesonhanh',storageBucket:'dovesonhanh.firebasestorage.app',messagingSenderId:'823137941008',appId:'1:823137941008:web:839fe21a48586886f57c95'};
    if(!firebase.apps.length){firebase.initializeApp(firebaseConfig);}
    var db=firebase.database();
    var totalEl=document.getElementById('totalCount');
    var onlineEl=document.getElementById('onlineCount');
    try{
      if(!sessionStorage.getItem('doveso_counted')){
        db.ref('stats/totalVisits').transaction(function(v){return (v||0)+1;},function(){try{sessionStorage.setItem('doveso_counted','1');}catch(e){}});
      }
    }catch(e){}
    db.ref('stats/totalVisits').on('value',function(s){if(totalEl){var v=s.val();totalEl.textContent=(v==null?'–':Number(v).toLocaleString('vi-VN'));}},function(){el.style.display='none';});
    var myId='u'+Date.now()+'_'+Math.random().toString(36).slice(2);
    var myRef=db.ref('presence/'+myId);
    myRef.set(true);
    myRef.onDisconnect().remove();
    db.ref('presence').on('value',function(s){if(onlineEl){var v=s.val();onlineEl.textContent=v?Object.keys(v).length:0;}},function(){el.style.display='none';});
  }catch(e){
    try{var c=document.getElementById('visitorCounter');if(c)c.style.display='none';}catch(_){}
  }
})();
